import React from "react";
import { Search } from "lucide-react";

const Banner = () => {
  return (
    <div>
  <section className="min-h-[80vh] flex flex-col justify-center items-center text-center bg-gradient-to-br from-pink-100 via-white to-blue-100 relative overflow-hidden">
      {/* Decorative Background Lines */}
      

      {/* Content */}
      <div className="relative z-10 px-4">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
          Deal Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">Products</span> <br />
          In A <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">Smart</span> Way !
        </h2>

        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          SmartDeals helps you sell, resell, and shop from trusted local sellers — all in one place!
        </p>

        {/* Search Bar */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center bg-white rounded-full shadow-md overflow-hidden w-[350px] md:w-[450px]">
            <input
              type="text"
              placeholder="search For Products, Categories..."
              className="flex-1 px-5 py-2 outline-none"
            />
            <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-3 text-white rounded-r-full">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-full font-semibold shadow-md hover:opacity-90 transition-all duration-300">
            Watch All Products
          </button>
          <button className="border border-[#9F62F2] text-[#632EE3] px-6 py-2 rounded-full font-semibold hover:bg-gradient-to-r hover:from-[#632EE3] hover:to-[#9F62F2] hover:text-white transition-all duration-300">
            Post an Product
          </button>
        </div>
      </div>
    </section>
    </div>
  );
};

export default Banner;
