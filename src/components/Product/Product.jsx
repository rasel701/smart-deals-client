import React from "react";
import { MapPin, Phone, Tag } from "lucide-react";
import { Link } from "react-router";

const Product = ({ item }) => {
  const {
    _id,
    title,
    image,
    category,
    description,
    price_min,
    price_max,
    condition,
    usage,
    location,
    seller_name,
    seller_image,
    seller_contact,
    status,
  } = item;
  return (
    <div>
      <div className="max-w-sm bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        {/* Product Image */}
        <div className="relative">
          <img src={image} alt={title} className="w-full h-56 object-cover" />
          <span
            className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full ${
              status === "sold"
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {status === "sold" ? "Sold" : "Available"}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Tag className="w-4 h-4 text-[#632EE3]" />
              {category}
            </span>
            <span className="capitalize">{condition}</span>
          </div>

          <div className="flex items-center justify-between text-gray-700">
            <span>
              💰{" "}
              <span className="font-semibold text-[#632EE3]">
                ৳{price_min} - ৳{price_max}
              </span>
            </span>
            <span className="text-sm">({usage})</span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-[#9F62F2]" />
              {location}
            </span>
          </div>

          <div className="border-t pt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={seller_image}
                alt={seller_name}
                className="w-10 h-10 rounded-full object-cover border"
              />
              <div>
                <p className="font-semibold text-gray-800">{seller_name}</p>
                <p className="text-xs text-gray-500">{seller_contact}</p>
              </div>
            </div>
            <Link
              to={`/productDetails/${_id}`}
              className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-sm px-4 py-2 rounded-full font-semibold hover:opacity-90 transition"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
