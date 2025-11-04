import React from "react";
import Product from "../Product/Product";

const LatestProducts = ({ data }) => {
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 justify-items-center  px-9 gap-y-7 my-7 max-w-[90%] mx-auto ">
      {data.map((item) => (
        <Product key={item?._id} item={item} />
      ))}
    </div>
  );
};

export default LatestProducts;
