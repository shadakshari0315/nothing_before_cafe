
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Flavours() {

  const [icecreams, setIcecreams] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH DATA USING AXIOS
  useEffect(() => {

    axios.get("http://localhost:4000/ice-cream")
      .then((response) => {
        setIcecreams(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setError("Unable to load ice creams!");
        setLoading(false);
      });

  }, []);

  const categories = [
    "All",
    "Classic",
    "Fruit",
    "Nutty",
    "Premium",
    "Special",
    "Traditional"
  ];

  let filteredProducts = icecreams.filter((item) => {

    const matchCategory =
      category === "All" || item.category === category;

    const searchText = search.toLowerCase();

    const matchSearch =
      (item.name || "").toLowerCase().includes(searchText) ||
      (item.flavour || "").toLowerCase().includes(searchText);

    return matchCategory && matchSearch;

  });

  if (sort === "low") {

    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );

  }

  if (sort === "high") {

    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );

  }

  function addToCart(item) {

    setCart((previousCart) => {

      const existing = previousCart.find(
        (product) => product.id === item.id
      );

      if (existing) {

        return previousCart.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity: product.quantity + 1
              }
            : product
        );

      }

      return [
        ...previousCart,
        {
          ...item,
          quantity: 1
        }
      ];

    });

  }

  if (loading) {

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">

        <h2 className="text-2xl font-bold text-[#6b352b]">
          Loading Delicious Ice Creams... 🍦
        </h2>

      </div>
    );

  }

  if (error) {

    return (
      <div className="flex min-h-screen items-center justify-center">

        <h2 className="text-2xl font-bold text-red-600">
          {error}
        </h2>

      </div>
    );

  }

  return (

    <div className="min-h-screen bg-[#fffaf5]">

      <section className="bg-[#f9e8df] px-6 py-16 text-center">

        <p className="font-bold uppercase tracking-[4px] text-[#a34e40]">
          Nothing Before Café
        </p>

        <h1 className="mt-4 text-5xl font-black text-[#542e26]">
          Our Delicious Flavours 🍦
        </h1>

      </section>

      <section className="px-6 py-16 md:px-12">

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>

            <h2 className="text-3xl font-black text-[#542e26]">
              Explore Our Ice Creams
            </h2>

          </div>

          <div className="rounded-full bg-[#f9e8df] px-5 py-3 font-bold text-[#6b352b]">
            🛒 Cart Items: {
              cart.reduce(
                (total, item) => total + item.quantity,
                0
              )
            }
          </div>

        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row">

          <input
            type="text"
            placeholder="🔍 Search ice cream..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-[#ead5ca] bg-white px-6 py-4 outline-none focus:border-[#a34e40]"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-[#ead5ca] bg-white px-6 py-4 outline-none"
          >

            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>

          </select>

        </div>

        <div className="mt-8 flex flex-wrap gap-3">

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-6 py-3 font-semibold ${
                category === item
                  ? "bg-[#6b352b] text-white"
                  : "bg-[#f9e8df] text-[#6b352b]"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        <p className="mb-7 mt-10 text-sm text-gray-500">
          Showing {filteredProducts.length} products
        </p>

  <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((item) => (

            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600";
                  }}
                  className="h-50 w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#6b352b]">
                  {item.category}
                </span>

                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-2 text-sm font-bold">
                  ⭐ {item.rating}
                </span>

              </div>

              <div className="p-7">

                <h3 className="text-xl font-bold text-[#542e26]">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="mt-3 text-sm font-semibold text-[#a66c5b]">
                  Flavour: {item.flavour}
                </p>

                <div className="mt-5 flex items-center justify-between">

                  <h2 className="text-2xl font-black text-[#6b352b]">
                    ₹{item.price}
                  </h2>

                  <button
                    onClick={() => addToCart(item)}
                    className="rounded-full bg-[#6b352b] px-5 py-3 text-sm font-bold text-white hover:bg-[#a34e40]"
                  >
                    + Add to Cart
                  </button>

                </div>

                {/* VIEW MORE BUTTON */}

                <Link
                  to={`/viewmore/${item.id}`}
                  className="mt-5 block rounded-full bg-[#6b352b] px-5 py-3 text-center font-bold text-white transition hover:bg-[#a34e40]"
                >
                  View More →
                </Link>

              </div>

            </div>

          ))}

        </div>

        {filteredProducts.length === 0 && (

          <div className="py-20 text-center">

            <p className="text-6xl">🍨</p>

            <h2 className="mt-5 text-2xl font-bold text-[#542e26]">
              No Ice Cream Found!
            </h2>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-6 rounded-full bg-[#6b352b] px-7 py-3 font-bold text-white"
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>

    </div>

  );

}

export default Flavours;
