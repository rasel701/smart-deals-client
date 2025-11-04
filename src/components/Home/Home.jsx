import React from "react";
import Banner from "../Banner/Banner";
import { useLoaderData } from "react-router";
import LatestProducts from "../LatestProducts/LatestProducts";

const Home = () => {
  const { data } = useLoaderData();
  console.log(data);
  return (
    <div>
      <Banner />
      <LatestProducts data={data}></LatestProducts>
    </div>
  );
};

export default Home;
