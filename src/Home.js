import React from "react";
import HeroSection from "./components/HeroSection";
import CategoryShowcase from "./components/CategoryShowcase";
import Services from "./components/Services";
import Trusted from "./components/Truested";
import FeatureProduct from "./components/FeatureProduct";

const Home = () => {
  const data = {
    name: "KV Shops",
  };
  return (
    <>
      <HeroSection myData={data} />
      <CategoryShowcase />
      <FeatureProduct />
      <Services />
      <Trusted />
    </>
  );
};

export default Home;
