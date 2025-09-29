import React from "react";

const PromoBanner = () => {
  return (
    <div className="py-12 px-4 bg-blue-600 text-white text-center rounded my-12">
      <h2 className="text-3xl font-bold mb-4">Limited Time Offer!</h2>
      <p className="mb-6 max-w-lg mx-auto">
        Get up to 20% off on select cameras and accessories. Hurry, offer ends
        soon!
      </p>
      <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100 transition">
        Shop Now
      </button>
    </div>
  );
};

export default PromoBanner;
