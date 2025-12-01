import React from "react";

function ProductCard(props) {
  const addToCart = ({ prdctName }) => {
    console.log(`Product Name: ${prdctName}`);
  };

  return (
    <div className="bg-white rounded p-3">
      <img
        src={props.img}
        className="h-40 w-full object-cover rounded"
        alt="Orange Image"
      />
      <p className="text-center mt-4">{props.name}</p>
      <p className="text-center">Price: ₹{props.price}</p>
      <p className="text-center">Category: {props.category}</p>
      <p className="text-center">Rating: {props.rating}</p>
      <button
        className="p-3 mt-2 bg-[oklch(87.9%_0.169_91.605)] text-[oklch(27.7%_0.046_192.524)] block mx-auto cursor-pointer"
        onClick={() => addToCart({ prdctName: props.name })}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
