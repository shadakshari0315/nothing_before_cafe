
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddIceCream = () => {

  const navigate = useNavigate();

  const API = "http://localhost:4000/ice-cream";

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (name === "image") {
      setImageError(false);
    }

  };

  // ADD ICE CREAM
  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION
    if (!formData.name.trim()) {
      alert("Please enter ice cream name.");
      return;
    }

    if (!formData.category) {
      alert("Please select a category.");
      return;
    }

    if (
      formData.price === "" ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) <= 0
    ) {
      alert("Please enter a valid price greater than zero.");
      return;
    }

    if (!formData.image.trim()) {
      alert("Please enter an image URL.");
      return;
    }

    if (!formData.description.trim()) {
      alert("Please enter ice cream description.");
      return;
    }

    try {

      setLoading(true);

      const newIceCream = {
        ...formData,
        name: formData.name.trim(),
        image: formData.image.trim(),
        description: formData.description.trim(),
        price: Number(formData.price)
      };

      await axios.post(API, newIceCream);

      alert("Ice cream added successfully!");

      setFormData({
        name: "",
        category: "",
        price: "",
        image: "",
        description: ""
      });

      setImageError(false);

      navigate("/admin/manage-icecream");

    } catch (error) {

      console.log("Error adding ice cream:", error);
      alert("Unable to add ice cream. Please try again.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen w-full bg-[#FFFAF5] px-6 py-10 sm:px-10 lg:px-16">

      {/* HEADING */}

      <div className="mb-10">

        <h1 className="text-3xl font-bold text-[#542E26]">
          Add New Ice Cream
        </h1>

        <p className="mt-2 text-[#A34E40]">
          Add a delicious new flavour to your NBC store.
        </p>

      </div>

      {/* FORM CONTAINER */}

      <div className="w-full rounded-lg border border-[#F0DED5] bg-white p-7 sm:p-10">

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* ICE CREAM NAME */}

          <div>

            <label className="mb-3 block font-semibold text-[#542E26]">
              Ice Cream Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter ice cream name"
              required
              className="w-full rounded-lg border border-[#E8D5CA] px-5 py-4 outline-none focus:border-[#6B352B]"
            />

          </div>

          {/* CATEGORY AND PRICE */}

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

            <div>

              <label className="mb-3 block font-semibold text-[#542E26]">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-[#E8D5CA] px-5 py-4 outline-none focus:border-[#6B352B]"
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

            <div>

              <label className="mb-3 block font-semibold text-[#542E26]">
                Price (₹)
              </label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-lg border border-[#E8D5CA] px-5 py-4 outline-none focus:border-[#6B352B]"
              />

            </div>

          </div>

          {/* IMAGE URL */}

          <div>

            <label className="mb-3 block font-semibold text-[#542E26]">
              Ice Cream Image URL
            </label>

            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
              required
              className="w-full rounded-lg border border-[#E8D5CA] px-5 py-4 outline-none focus:border-[#6B352B]"
            />

            {/* IMAGE PREVIEW */}

            {formData.image && (

              <div className="mt-5">

                <p className="mb-3 font-medium text-[#542E26]">
                  Image Preview
                </p>

                {imageError ? (

                  <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    Unable to load image. Please check the image URL.
                  </p>

                ) : (

                  <img
                    src={formData.image}
                    alt="Ice cream preview"
                    className="h-40 w-40 rounded-lg border border-[#F0DED5] object-cover"
                    onError={() => setImageError(true)}
                  />

                )}

              </div>

            )}

          </div>

          {/* DESCRIPTION */}

          <div>

            <label className="mb-3 block font-semibold text-[#542E26]">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter ice cream description"
              rows="5"
              required
              className="w-full resize-none rounded-lg border border-[#E8D5CA] px-5 py-4 outline-none focus:border-[#6B352B]"
            />

          </div>

          {/* BUTTONS */}

          <div className="flex flex-col gap-4 pt-4 sm:flex-row">

            <button
              type="button"
              onClick={() => navigate("/admin/manage-icecream")}
              disabled={loading}
              className="rounded-lg border border-[#6B352B] px-8 py-4 font-semibold text-[#6B352B] hover:bg-[#FFFAF5] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-[#6B352B] px-10 py-4 font-semibold text-white transition hover:bg-[#542E26] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Adding..." : "Add Ice Cream"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );

};

export default AddIceCream;
