import React from "react";
import ProductCard from "./components/ProductCard";
import orange from "./assets/images/orange.jpeg";
import hpLaptop from "./assets/images/hpLaptop.jpeg";
import tomato from "./assets/images/tomato.jpeg";
import ladiesFinger from "./assets/images/ladiesFinger.jpeg";
import beetroot from "./assets/images/beetroot.jpeg";
import { useState } from "react";

function App() {
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [isopen, setIsOpen] = useState(false);

  const handleNavMenu = () => {
    setIsOpen(!isopen);
  };

  const products = [
    {
      img: orange,
      name: "Fresh Oranges",
      price: 25,
      category: "Fruits",
      rating: "4.5",
    },
    {
      img: hpLaptop,
      name: "Hp Laptop",
      price: 80000,
      category: "Gadgets",
      rating: "3",
    },
    {
      img: tomato,
      name: "Fresh Tomatoes",
      price: 12,
      category: "Vegetables",
      rating: "5",
    },
    {
      img: ladiesFinger,
      name: "Ladies Finger",
      price: 15,
      category: "Vegetables",
      rating: "4.5",
    },
    {
      img: beetroot,
      name: "Beetroot",
      price: 16,
      category: "Vegetables",
      rating: "3.5",
    },
  ];

  const selectCategory = (event) => {
    setCategory(event.target.value);
  };

  const searchProduct = (event) => {
    setName(event.target.value);
  };

  const sortProducts = (event) => {
    setPrice(event.target.value);
  };

  const filteredProducts = products
    .filter((p) => (category === "" ? true : p.category === category))
    .filter((p) =>
      name.trim() === ""
        ? true
        : p.name.toLowerCase().includes(name.toLowerCase())
    )
    .sort((a, b) => {
      if (price === "priceLow") return a.price - b.price;
      if (price === "priceHigh") return b.price - a.price;
      if (price === "ratingHigh") return b.rating - a.rating;
      if (price === "ratingLow") return a.rating - b.rating;
      return 0;
    });

  return (
    <>
      <nav className="p-6 text-white w-full">
        <div className="flex sm:items-center gap-4 justify-between">
          <h1 className="text-2xl md:text-5xl font-bold text-[oklch(87.9%_0.169_91.605)]">
            DailyHive Mart
          </h1>

          <ul className="hidden font-semibold text-lg md:flex flex-wrap gap-5 sm:gap-8 text-[oklch(87.9%_0.169_91.605)] justify-center sm:justify-end">
            <li className="">
              <a href="">Home</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Products</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>

          <button
            className="md:hidden text-2xl text-[oklch(87.9%_0.169_91.605)]"
            onClick={handleNavMenu}
          >
            {isopen ? "X" : "☰"}
          </button>
        </div>

        {isopen ? (
          <ul className="font-semibold text-lg flex flex-col flex-wrap gap-5 sm:gap-8 text-[oklch(87.9%_0.169_91.605)] justify-center sm:justify-end mt-2">
            <li className="">
              <a href="">Home</a>
            </li>
            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Products</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>
        ) : (
          true
        )}
      </nav>

      <header className="text-3xl text-white text-center">
        “Shop Fresh. Shop Smart.”
      </header>

      <div className="flex gap-6 items-center justify-center mt-10 flex-wrap">
        <div className="text-white p-4 w-64  rounded bg-[oklch(27.7%_0.046_192.524)]">
          <label className="block mb-2 font-semibold" htmlFor="listCategory">
            Sort by Category:
          </label>
          <select
            className="w-full p-2"
            id="listCategory"
            onChange={selectCategory}
          >
            <option className="bg-[oklch(27.7%_0.046_192.524)]" value="">
              All
            </option>
            <option className="bg-[oklch(27.7%_0.046_192.524)]" value="Fruits">
              Fruits
            </option>
            <option className="bg-[oklch(27.7%_0.046_192.524)]" value="Gadgets">
              Gadgets
            </option>
            <option
              className="bg-[oklch(27.7%_0.046_192.524)]"
              value="Vegetables"
            >
              Vegetables
            </option>
          </select>
        </div>

        <div className="bg-[oklch(27.7%_0.046_192.524)] flex gap-3">
          <input
            className="text-white rounded p-3"
            type="text"
            placeholder="🔍 Search..."
            onChange={searchProduct}
          />
        </div>

        <div className="bg-[oklch(27.7%_0.046_192.524)] text-white p-4 w-64 rounded">
          <label className="block font-semibold mb-2" htmlFor="sortPrdt">
            Sort by:
          </label>
          <select className="p-2" id="sortPrdt" onChange={sortProducts}>
            <option className="bg-[oklch(27.7%_0.046_192.524)]" value="">
              Select
            </option>
            <option
              className="bg-[oklch(27.7%_0.046_192.524)]"
              value="priceHigh"
            >
              Price (High to Low)
            </option>
            <option
              className="bg-[oklch(27.7%_0.046_192.524)]"
              value="priceLow"
            >
              Price (Low to High)
            </option>
            <option
              className="bg-[oklch(27.7%_0.046_192.524)]"
              value="ratingHigh"
            >
              Rating (High to Low)
            </option>
            <option
              className="bg-[oklch(27.7%_0.046_192.524)]"
              value="ratingLow"
            >
              Rating (Low to High)
            </option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={index}
            img={product.img}
            name={product.name}
            price={product.price}
            category={product.category}
            rating={product.rating}
          />
        ))}
      </div>
    </>
  );
}

export default App;
