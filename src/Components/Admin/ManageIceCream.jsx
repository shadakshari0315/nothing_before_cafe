
import React, { useEffect, useState } from "react";
import axios from "axios";

const ManageIceCream = () => {

  const API = "http://localhost:4000/ice-cream";

  const [icecreams, setIcecreams] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: ""
  });

  // FETCH ICE CREAMS
  const fetchIceCreams = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await axios.get(API);

      setIcecreams(response.data);

    } catch (error) {

      console.log("Error fetching ice creams:", error);
      setError("Unable to load ice creams. Please try again.");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchIceCreams();

  }, []);

  // DELETE ICE CREAM
  const deleteIceCream = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this ice cream?"
    );

    if (!confirmDelete) return;

    try {

      setDeletingId(id);

      await axios.delete(`${API}/${id}`);

      setIcecreams((prev) =>
        prev.filter((item) => item.id !== id)
      );

      alert("Ice cream deleted successfully!");

    } catch (error) {

      console.log(error);
      alert("Unable to delete ice cream.");

    } finally {

      setDeletingId(null);

    }

  };

  // OPEN EDIT FORM
  const handleEdit = (item) => {

    setEditId(item.id);

    setFormData({
      name: item.name || "",
      category: item.category || "",
      price: item.price ?? "",
      image: item.image || ""
    });

    setShowEdit(true);

  };

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  // UPDATE ICE CREAM
  const handleUpdate = async (e) => {

    e.preventDefault();

    if (Number(formData.price) < 0 || formData.price === "") {
      alert("Please enter a valid price.");
      return;
    }

    try {

      setUpdating(true);

      const updatedData = {
        ...formData,
        price: Number(formData.price)
      };

      const response = await axios.put(
        `${API}/${editId}`,
        updatedData
      );

      setIcecreams((prev) =>
        prev.map((item) =>
          item.id === editId ? response.data : item
        )
      );

      setShowEdit(false);
      setEditId(null);

      alert("Ice cream updated successfully!");

    } catch (error) {

      console.log(error);
      alert("Unable to update ice cream.");

    } finally {

      setUpdating(false);

    }

  };

  // SEARCH AND CATEGORY FILTER
  const filteredIceCreams = icecreams.filter((item) => {

    const matchSearch = item.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchSearch && matchCategory;

  });

  // LOADING
  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-[#FFFAF5]">

        <div className="text-center">

          <div className="mb-4 animate-bounce text-5xl">
            🍦
          </div>

          <p className="text-xl font-semibold text-[#6B352B]">
            Loading Ice Creams...
          </p>

        </div>

      </div>

    );

  }

  return (

    <div className="w-full min-h-screen bg-[#FFFAF5] px-6 py-10 sm:px-10 lg:px-16">

      {/* PAGE HEADING */}

      <div className="mb-10">

        <h1 className="text-3xl font-bold text-[#542E26]">
          Manage Ice Creams
        </h1>

        <p className="mt-2 text-[#A34E40]">
          View, edit and delete your ice cream products.
        </p>

      </div>

      {/* ERROR MESSAGE */}

      {error && (

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-red-700">

          <p>{error}</p>

          <button
            onClick={fetchIceCreams}
            className="font-bold underline"
          >
            Retry
          </button>

        </div>

      )}

      {/* SEARCH AND FILTER */}

      <div className="mb-8 flex flex-col gap-5 rounded-lg border border-[#F0DED5] bg-white p-6 md:flex-row">

        <input
          type="text"
          placeholder="Search ice creams..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
        >

          <option value="All">All Categories</option>
          <option value="Classic">Classic</option>
          <option value="Fruit">Fruit</option>
          <option value="Nutty">Nutty</option>
          <option value="Premium">Premium</option>
          <option value="Special">Special</option>
          <option value="Traditional">Traditional</option>

        </select>

      </div>

      {/* PRODUCT COUNT */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

        <p className="font-semibold text-[#542E26]">
          Total Ice Creams: {filteredIceCreams.length}
        </p>

        <p className="text-sm text-[#A34E40]">
          Showing {filteredIceCreams.length} of {icecreams.length} products
        </p>

      </div>

      {/* PRODUCT TABLE */}

      <div className="overflow-hidden rounded-lg border border-[#F0DED5] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-212.5 text-left">

            <thead className="bg-[#F9E8DF] text-[#542E26]">

              <tr>

                <th className="p-6">Image</th>
                <th className="p-6">Ice Cream Name</th>
                <th className="p-6">Category</th>
                <th className="p-6">Price</th>
                <th className="p-6">Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredIceCreams.length > 0 ? (

                filteredIceCreams.map((item) => (

                  <tr
                    key={item.id}
                    className="border-t border-[#F0DED5] hover:bg-[#FFFAF5]"
                  >

                    {/* IMAGE */}

                    <td className="p-6">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-28 w-28 rounded-lg object-cover shadow-sm"
                      />

                    </td>

                    {/* NAME */}

                    <td className="p-6 font-semibold text-[#542E26]">
                      {item.name}
                    </td>

                    {/* CATEGORY */}

                    <td className="p-6 text-[#A34E40]">
                      {item.category}
                    </td>

                    {/* PRICE */}

                    <td className="p-6 font-semibold text-[#6B352B]">
                      ₹{Number(item.price || 0).toFixed(2)}
                    </td>

                    {/* ACTIONS */}

                    <td className="p-6">

                      <div className="flex flex-col gap-3">

                        <button
                          onClick={() => handleEdit(item)}
                          disabled={deletingId === item.id}
                          className="w-32 rounded-lg bg-[#6B352B] px-5 py-3 font-semibold text-white transition hover:bg-[#542E26] disabled:opacity-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteIceCream(item.id)}
                          disabled={deletingId === item.id}
                          className="w-32 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                        >
                          {deletingId === item.id ? "Deleting..." : "Delete"}
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="py-14 text-center text-gray-500"
                  >

                    <div className="mb-3 text-5xl">
                      🍨
                    </div>

                    <p className="font-semibold text-[#542E26]">
                      No Ice Creams Found
                    </p>

                    <p className="mt-2 text-sm">
                      Try another search or category.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* EDIT POPUP */}

      {showEdit && (

        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

          <div className="my-8 w-full max-w-lg rounded-xl bg-white p-8 shadow-xl">

            {/* POPUP HEADING */}

            <div className="mb-7 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-[#542E26]">
                Edit Ice Cream
              </h2>

              <button
                type="button"
                onClick={() => setShowEdit(false)}
                disabled={updating}
                className="text-3xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            {/* EDIT FORM */}

            <form onSubmit={handleUpdate} className="space-y-5">

              {/* NAME */}

              <div>

                <label className="mb-2 block font-medium text-[#542E26]">
                  Ice Cream Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
                />

              </div>

              {/* CATEGORY */}

              <div>

                <label className="mb-2 block font-medium text-[#542E26]">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
                >

                  <option value="">Select Category</option>
                  <option value="Classic">Classic</option>
                  <option value="Fruit">Fruit</option>
                  <option value="Nutty">Nutty</option>
                  <option value="Premium">Premium</option>
                  <option value="Special">Special</option>
                  <option value="Traditional">Traditional</option>

                </select>

              </div>

              {/* PRICE */}

              <div>

                <label className="mb-2 block font-medium text-[#542E26]">
                  Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                  className="w-full rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
                />

              </div>

              {/* IMAGE URL */}

              <div>

                <label className="mb-2 block font-medium text-[#542E26]">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#E8D5CA] px-4 py-3 outline-none focus:border-[#6B352B]"
                />

              </div>

              {/* IMAGE PREVIEW */}

              {formData.image && (

                <div>

                  <p className="mb-2 font-medium text-[#542E26]">
                    Image Preview
                  </p>

                  <img
                    src={formData.image}
                    alt="Preview"
                    className="h-36 w-36 rounded-lg border border-[#E8D5CA] object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                </div>

              )}

              {/* FORM BUTTONS */}

              <div className="flex gap-4 pt-3">

                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  disabled={updating}
                  className="w-1/2 rounded-lg border border-[#6B352B] py-3 font-semibold text-[#6B352B] hover:bg-[#FFFAF5] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating}
                  className="w-1/2 rounded-lg bg-[#6B352B] py-3 font-semibold text-white hover:bg-[#542E26] disabled:opacity-50"
                >
                  {updating ? "Updating..." : "Update Ice Cream"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );

};

export default ManageIceCream;
