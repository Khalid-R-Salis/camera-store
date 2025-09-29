import React from "react";

const HeroBanner = () => {
  return (
    <div className="bg-gray-200 h-96 flex flex-col justify-center items-center text-center">
      <h1 className="text-4xl font-bold mb-4">Capture Your Moments</h1>
      <p className="mb-6 max-w-xl">
        Explore the best cameras and accessories to bring your photography to
        life.
      </p>
      <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
        Shop Now
      </button>
    </div>
  );
};

export default HeroBanner;
