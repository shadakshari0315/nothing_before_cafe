
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewUsers = () => {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  // GET USERS AND ORDERS
  useEffect(() => {

    try {

      const savedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      setUsers(Array.isArray(savedUsers) ? savedUsers : []);
      setOrders(Array.isArray(savedOrders) ? savedOrders : []);

    } catch (error) {

      console.error("Error loading users:", error);

      setUsers([]);
      setOrders([]);

    }

  }, []);

  // GET USER ORDERS
  const getUserOrders = (user) => {

    return orders.filter((order) => {

      const orderEmail =
        order.customer?.email || order.customerEmail || "";

      const orderUserId =
        order.userId || "";

      return (
        (user.email &&
          orderEmail.toLowerCase() === user.email.toLowerCase()) ||
        (user.id &&
          String(orderUserId) === String(user.id))
      );

    });

  };

  // GET USER ORDER COUNT
  const getOrderCount = (user) => {

    return getUserOrders(user).length;

  };

  // GET USER TOTAL SPENDING
  const getTotalSpending = (user) => {

    return getUserOrders(user)
      .filter((order) => order.orderStatus !== "Cancelled")
      .reduce(
        (total, order) =>
          total + Number(order.totalAmount || 0),
        0
      );

  };

  // DELETE USER
  const deleteUser = (user) => {

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.name || "this user"}?`
    );

    if (confirmDelete) {

      const updatedUsers = users.filter(
        (item) => item.id !== user.id
      );

      setUsers(updatedUsers);

      localStorage.setItem(
        "users",
        JSON.stringify(updatedUsers)
      );

      setSelectedUser(null);

    }

  };

  // SEARCH USERS
  const filteredUsers = users.filter((user) => {

    const name = user.name || "";
    const email = user.email || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );

  });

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
          View Users
        </h1>

        <p className="mt-2 text-gray-500">
          View and manage registered NBC customers.
        </p>

      </div>

      {/* SUMMARY CARDS */}

      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div className="rounded-xl border border-[#eadbd0] bg-white p-6">

          <p className="text-sm font-semibold text-gray-500">
            Total Users
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#6b352b]">
            {users.length}
          </h2>

        </div>

        <div className="rounded-xl border border-[#eadbd0] bg-white p-6">

          <p className="text-sm font-semibold text-gray-500">
            Total Orders
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#a34e40]">
            {orders.length}
          </h2>

        </div>

      </div>

      {/* SEARCH */}

      <div className="mb-6">

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[#eadbd0] bg-white px-5 py-3 outline-none focus:border-[#6b352b]"
        />

        <p className="mt-2 text-sm text-gray-500">
          Showing {filteredUsers.length} of {users.length} customers
        </p>

      </div>

      {/* USERS TABLE */}

      <div className="overflow-x-auto rounded-xl border border-[#eadbd0] bg-white">

        <table className="w-full min-w-225 text-left">

          <thead className="bg-[#6b352b] text-white">

            <tr>

              <th className="p-5">User</th>
              <th className="p-5">Email</th>
              <th className="p-5">Phone</th>
              <th className="p-5">Total Orders</th>
              <th className="p-5">Total Spending</th>
              <th className="p-5">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredUsers.length > 0 ? (

              filteredUsers.map((user, index) => (

                <tr
                  key={user.id || index}
                  className="border-b border-[#eadbd0] hover:bg-[#fffaf5]"
                >

                  <td className="p-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f9e8df] text-xl">
                        👤
                      </div>

                      <span className="font-bold text-[#542e26]">
                        {user.name || "User"}
                      </span>

                    </div>

                  </td>

                  <td className="p-5 text-gray-600">
                    {user.email || "N/A"}
                  </td>

                  <td className="p-5 text-gray-600">
                    {user.phone || user.mobile || "N/A"}
                  </td>

                  <td className="p-5">

                    <span className="rounded-full bg-[#f9e8df] px-4 py-2 font-bold text-[#6b352b]">
                      {getOrderCount(user)}
                    </span>

                  </td>

                  <td className="p-5 font-bold text-[#6b352b]">
                    ₹{getTotalSpending(user).toFixed(2)}
                  </td>

                  <td className="p-5">

                    <div className="flex gap-3">

                      <button
                        onClick={() => setSelectedUser(user)}
                        className="rounded-lg bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700"
                      >
                        View
                      </button>

                      <button
                        onClick={() => deleteUser(user)}
                        className="rounded-lg bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="6"
                  className="p-10 text-center text-gray-500"
                >
                  No users found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* USER DETAILS POPUP */}

      {selectedUser && (

        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedUser(null)}
        >

          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-black text-[#542e26]">
                User Details
              </h2>

              <button
                onClick={() => setSelectedUser(null)}
                className="text-2xl font-bold text-gray-500 hover:text-red-600"
              >
                ✕
              </button>

            </div>

            {/* USER PROFILE */}

            <div className="mb-6 flex flex-col items-center rounded-lg bg-[#fffaf5] p-6">

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f9e8df] text-4xl">
                👤
              </div>

              <h3 className="mt-3 text-xl font-black text-[#542e26]">
                {selectedUser.name || "User"}
              </h3>

              <p className="text-sm text-gray-500">
                {selectedUser.email || "N/A"}
              </p>

            </div>

            {/* PERSONAL DETAILS */}

            <div className="mb-6">

              <h3 className="mb-4 text-lg font-bold text-[#6b352b]">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-bold text-[#542e26]">
                    {selectedUser.name || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="break-all font-bold text-[#542e26]">
                    {selectedUser.email || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-bold text-[#542e26]">
                    {selectedUser.phone || selectedUser.mobile || "N/A"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-bold text-[#542e26]">
                    {selectedUser.address || "N/A"}
                  </p>
                </div>

              </div>

            </div>

            {/* ORDER SUMMARY */}

            <div className="mb-6 rounded-lg bg-[#fffaf5] p-5">

              <h3 className="mb-4 text-lg font-bold text-[#6b352b]">
                Order Summary
              </h3>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="text-sm text-gray-500">
                    Total Orders
                  </p>

                  <p className="mt-1 text-2xl font-black text-[#6b352b]">
                    {getOrderCount(selectedUser)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Total Spending
                  </p>

                  <p className="mt-1 text-2xl font-black text-[#6b352b]">
                    ₹{getTotalSpending(selectedUser).toFixed(2)}
                  </p>
                </div>

              </div>

            </div>

            {/* ORDER HISTORY */}

            <div className="mb-6">

              <h3 className="mb-4 text-lg font-bold text-[#6b352b]">
                Order History
              </h3>

              <div className="space-y-3">

                {getUserOrders(selectedUser).length > 0 ? (

                  getUserOrders(selectedUser).map((order, index) => (

                    <div
                      key={order.orderId || index}
                      className="rounded-lg border border-[#eadbd0] p-4"
                    >

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        <p className="font-bold text-[#542e26]">
                          {order.orderId || `Order ${index + 1}`}
                        </p>

                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                          order.orderStatus === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : order.orderStatus === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {order.orderStatus || "Pending"}
                        </span>

                      </div>

                      <p className="mt-2 text-sm text-gray-500">
                        {order.orderDate
                          ? new Date(order.orderDate).toLocaleDateString()
                          : "Date unavailable"}
                      </p>

                      <p className="mt-2 font-bold text-[#6b352b]">
                        ₹{Number(order.totalAmount || 0).toFixed(2)}
                      </p>

                    </div>

                  ))

                ) : (

                  <p className="rounded-lg bg-[#fffaf5] p-5 text-center text-gray-500">
                    This customer has not placed any orders yet.
                  </p>

                )}

              </div>

            </div>

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full rounded-lg bg-[#6b352b] py-3 font-bold text-white transition hover:bg-[#a34e40]"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>

  );

};

export default ViewUsers;
