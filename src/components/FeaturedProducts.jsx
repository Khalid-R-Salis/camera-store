import React from "react";

const products = [
  {
    name: "Canon EOS 90D",
    price: "$1200",
    img: "https://picsum.photos/300/200?random=1",
  },
  {
    name: "Nikon D7500",
    price: "$1100",
    img: "https://picsum.photos/300/200?random=2",
  },
  {
    name: "Sony Alpha a7",
    price: "$2000",
    img: "https://picsum.photos/300/200?random=3",
  },
  {
    name: "Fujifilm X-T4",
    price: "$1400",
    img: "https://picsum.photos/300/200?random=4",
  },
];

const FeaturedProducts = () => {
  return (
    <div className="py-12 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Featured Products</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {products.map((prod) => (
          <div
            key={prod.name}
            className="border rounded overflow-hidden shadow hover:shadow-lg transition"
          >
            <img
              src={prod.img}
              alt={prod.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="font-semibold">{prod.name}</h3>
              <p className="text-blue-600 font-bold">{prod.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
