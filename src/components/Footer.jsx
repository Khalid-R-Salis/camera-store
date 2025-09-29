import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul>
            <li className="mb-2 hover:underline cursor-pointer">Home</li>
            <li className="mb-2 hover:underline cursor-pointer">Products</li>
            <li className="mb-2 hover:underline cursor-pointer">About Us</li>
            <li className="mb-2 hover:underline cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <span className="hover:text-blue-500 cursor-pointer">Facebook</span>
            <span className="hover:text-blue-400 cursor-pointer">Twitter</span>
            <span className="hover:text-pink-500 cursor-pointer">
              Instagram
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Newsletter</h3>
          <p className="mb-4">Subscribe to get the latest deals and offers.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="p-2 rounded text-black flex-1"
            />
            <button
              type="submit"
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <p className="text-center mt-12 text-gray-400">
        &copy; {new Date().getFullYear()} Camera Store. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
