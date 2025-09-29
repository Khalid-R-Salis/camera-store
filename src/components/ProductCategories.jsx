import React from "react";

const categories = [
  { name: "DSLR Cameras", img: "https://picsum.photos/300/200?random=2" },
  { name: "Lenses", img: "https://picsum.photos/300/200?random=1" },
  { name: "Tripods", img: "https://picsum.photos/300/200?random=3" },
];

const ProductCategories = () => {
  return (
    <div className="py-12 px-4 grid md:grid-cols-3 gap-6">
      {categories.map((cat) => (
        <div
          key={cat.name}
          className="border rounded overflow-hidden shadow hover:shadow-lg transition"
        >
          <img
            src={cat.img}
            alt={cat.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4 text-center font-semibold">{cat.name}</div>
        </div>
      ))}
    </div>
  );
};

export default ProductCategories;
