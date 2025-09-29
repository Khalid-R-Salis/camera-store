import React from "react";
import one from "../../one.png";

const SEOSection = () => {
  return (
    <div className="py-12 px-4 bg-gray-50 flex flex-col md:flex-row items-center gap-6">
      <img
        src={one}
        alt="SEO"
        className="rounded shadow-sm w-full md:w-96 h-64 object-cover"
      />
      <div className="max-w-xl ml-0">
        <h2 className="text-2xl font-bold mb-4">Why Choose Our Cameras?</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
          posuere erat a ante. Sed posuere consectetur est at lobortis.
          Curabitur blandit tempus porttitor. Cras justo odio, dapibus ac
          facilisis in, egestas eget quam. Aenean lacinia bibendum nulla sed
          consectetur.
        </p>
      </div>
    </div>
  );
};

export default SEOSection;
