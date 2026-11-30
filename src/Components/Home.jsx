
import React from "react";
import { Link } from "react-router-dom";

function Home() {

  const categories = [
    {
      name: "Classic",
      description: "Timeless vanilla and chocolate favourites.",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
    },
    {
      name: "Fruit",
      description: "Fresh and refreshing fruity flavours.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdGB6slx9yNkdBYvv2gxJx496o9ZRxPl4sdBkJyMpmt4m6dlhU_J2jpHup&s=10"
    },
    {
      name: "Nutty",
      description: "Delicious flavours with crunchy nuts.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAzkA7i3lI1wD8mFXGPK_SdElRo-2bf5hAkWveBNkPO1q0duByjbihui80&s=10"
    },
    {
      name: "Premium",
      description: "Rich and creamy premium scoops.",
      image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600"
    },
    {
      name: "Special",
      description: "Unique treats made for special moments.",
      image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=600"
    },
    {
      name: "Traditional",
      description: "Enjoy the taste of traditional desserts.",
      image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600"
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fffaf5] text-[#39251f]">

      {/* HERO SECTION */}

      <section className="bg-[#f9e8df] px-6 py-16 md:px-16 md:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">

          <div className="max-w-xl">

            <p className="text-sm font-bold uppercase tracking-[3px] text-[#a34e40]">
              Welcome to Nothing Before Café
            </p>

            <h1 className="mt-6 text-4xl font-black leading-tight text-[#542e26] sm:text-5xl lg:text-6xl">
              Life Is Better
              <br />
              With A Scoop!
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#76584f]">
              Discover delicious flavours, creamy textures and
              unforgettable sweetness. Your favourite ice cream
              is waiting for you!
            </p>

            <Link
              to="/flavours"
              className="mt-8 inline-flex rounded-full bg-[#6b352b] px-8 py-4 font-bold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#a34e40]"
            >
              Explore Flavours →
            </Link>

            <div className="mt-12 flex gap-14">

              <div>
                <h2 className="text-3xl font-black text-[#6b352b]">
                  30+
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Delicious Flavours
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black text-[#6b352b]">
                  100%
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Sweet Happiness
                </p>
              </div>

            </div>

          </div>

          {/* HERO IMAGE */}

          <div>
            <img
              src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000"
              alt="Delicious chocolate ice cream"
              className="h-[350px] w-full rounded-[35px] object-cover shadow-2xl md:h-[460px]"
            />
          </div>

        </div>

      </section>


      {/* FLAVOUR COLLECTION */}

      <section className="bg-[#fffaf5] px-6 py-20 md:px-12 md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="font-bold uppercase tracking-[3px] text-[#a34e40]">
              Explore Our Collection
            </p>

            <h2 className="mt-4 text-3xl font-black text-[#542e26] md:text-4xl">
              Choose Your Favourite Flavour
            </h2>
          </div>


          {/* FLAVOUR IMAGE CARDS */}

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {categories.map((item) => (

              <Link
                to="/flavours"
                key={item.name}
                className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="overflow-hidden">

                  <img
                    src={item.image}
                    alt={`${item.name} ice cream`}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                </div>

                <div className="px-6 py-6 text-center">

                  <h3 className="text-xl font-bold text-[#6b352b]">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  <p className="mt-5 font-bold text-[#a34e40]">
                    Explore Flavours →
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* SPECIAL BANNER */}

      
{/* SPECIAL BANNER */}

<section className="relative flex min-h-[430px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#542b23] via-[#7b4032] to-[#542b23] px-6 py-20 text-center">

  {/* Decorative circles */}

  <div className="pointer-events-none absolute -left-10 top-10 flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/5 text-6xl opacity-40 md:left-16 md:h-44 md:w-44">
    🍦
  </div>

  <div className="pointer-events-none absolute -right-10 bottom-5 flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-white/5 text-7xl opacity-40 md:right-16 md:h-48 md:w-48">
    🍨
  </div>

  <div className="pointer-events-none absolute right-[20%] top-8 hidden h-20 w-20 items-center justify-center rounded-full bg-white/5 text-4xl opacity-40 md:flex">
    🍓
  </div>

  {/* Main content */}

  <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">

    <p className="rounded-full border border-[#ffd4bd]/40 bg-white/10 px-5 py-3 text-xs font-bold tracking-[3px] text-[#ffd4bd] sm:text-sm">
      ✨ A LITTLE SWEETNESS GOES A LONG WAY ✨
    </p>

    <h2 className="mt-7 text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
      Happiness Comes in
      <span className="mt-2 block text-[#ffc49e]">
        Scoops!
      </span>
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#f5dfd5] md:text-lg">
      Life is sweeter with ice cream! Discover delicious
      flavours, creamy textures and unforgettable moments.
      Your happiness starts with one scoop.
    </p>

    <Link
      to="/flavours"
      className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#fffaf5] px-9 py-4 font-extrabold text-[#6b352b] shadow-xl transition duration-300 hover:-translate-y-2 hover:bg-[#ffc49e] hover:shadow-2xl"
    >
      Explore Our Flavours
      <span className="text-xl">→</span>
    </Link>

    <p className="mt-9 text-xs font-bold tracking-[3px] text-[#e9b9a6]">
      MADE WITH LOVE • SERVED WITH HAPPINESS
    </p>

  </div>

</section>



      {/* FOOTER */}

    
{/* FOOTER */}

<footer className="bg-gradient-to-br from-[#38211c] to-[#512d25] px-6 pt-16 text-white md:px-12 lg:px-20">

  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">

    {/* BRAND */}

    <div>

      <Link to="/" className="inline-block">

        <h2 className="text-4xl font-black tracking-wide text-white">
          NBC
        </h2>

        <p className="mt-1 text-[11px] font-bold tracking-[3px] text-[#e9b9a6]">
          NOTHING BEFORE CAFÉ
        </p>

      </Link>

      <p className="mt-6 max-w-xs text-sm leading-8 text-[#e6d2ca]">
        Bringing happiness to every moment with delicious
        ice creams, delightful flavours and unforgettable
        sweetness.
      </p>
    </div>

 {/* QUICK LINKS */}

    <div>

      <h3 className="mb-7 text-lg font-bold text-[#ffc49e]">
        Quick Links
      </h3>

      <div className="flex flex-row gap-4">

        <Link to="/" className="text-sm text-[#e6d2ca] transition hover:translate-x-2 hover:text-white">
          Home
        </Link>

        <Link to="/flavours" className="text-sm text-[#e6d2ca] transition hover:translate-x-2 hover:text-white">
          Flavours
        </Link>

        <Link to="/about" className="text-sm text-[#e6d2ca] transition hover:translate-x-2 hover:text-white">
          About Us
        </Link>

        <Link to="/contact" className="text-sm text-[#e6d2ca] transition hover:translate-x-2 hover:text-white">
          Contact
        </Link>

      </div>

    </div>





    {/* CONTACT */}

    <div>

      <h3 className="mb-7 text-lg font-bold text-[#ffc49e]">
        Visit NBC
      </h3>

      <p className="text-sm leading-8 text-[#e6d2ca]">
        Discover your favourite ice cream and make
        every moment a little sweeter.
      </p>

      <Link
        to="/contact"
        className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#ffc49e] px-6 py-3 text-sm font-bold text-[#542b23] shadow-lg transition hover:-translate-y-1 hover:bg-white"
      >
        Get In Touch
        <span>→</span>
      </Link>

    </div>

  </div>


  {/* BOTTOM FOOTER */}

  <div className="border-t border-[#765047]">

    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row">

      <p className="text-xs leading-6 text-[#d8bfb5]">
        © {new Date().getFullYear()} Nothing Before Café. All Rights Reserved.
      </p>

      <p className="text-xs font-bold tracking-[2px] text-[#e9b9a6]">
        MADE WITH LOVE & SWEETNESS
      </p>

    </div>

  </div>

</footer>


    </div>
  );
}

export default Home;
