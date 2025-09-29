import React from "react";

const categories = ["DSLR Cameras", "Lenses", "Tripods", "Accessories"];

const MegaMenu = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-6">
        {categories.map((cat) => (
          <li key={cat} className="relative group cursor-pointer">
            {cat}
            <div className="absolute left-0 top-full mt-2 w-40 bg-white text-black rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-200">Subcategory 1</li>
                <li className="px-4 py-2 hover:bg-gray-200">Subcategory 2</li>
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MegaMenu;
