import React from "react";
import { BiLogoPlayStore } from "react-icons/bi";
import { FaAppStoreIos } from "react-icons/fa";
import { NavLink } from "react-router";
import useProducts from "../../Hook/useProducts";
import Product from "../Product/Product";

const Home = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 8);
  return (
    <div className="bg-[#efeeee]">
      <div className="max-w-screen-xl mx-auto w-full pt-4 md:pt-8 lg:pt-12 flex flex-col justify-center items-center text-center">
        <h2 className="text-[72px] font-bold">
          We Build <br />
          <span className="text-[#632EE3]">Productive </span>
          Apps
        </h2>
        <p className="text-[#627382] mt-4">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br /> Our goal is to turn your ideas into digital experiences that
          truly make an impact.
        </p>
        <div className="mt-6">
          <button className="btn w-[150px] p-2 rounded-xl mr-3">
            <NavLink
              to="https://play.google.com/store/games?device=windows"
              className="flex justify-between items-center"
            >
              <BiLogoPlayStore className="mr-2" /> Google Play
            </NavLink>
          </button>
          <button className="btn w-[150px] p-2 rounded-xl">
            <NavLink
              to="https://www.apple.com/app-store/"
              className="flex justify-between items-center"
            >
              <FaAppStoreIos className="mr-2" /> App Store
            </NavLink>{" "}
          </button>
        </div>
        <div>
          <img
            src="/public/assets/hero.png"
            className="mt-6 h-[200px]  md:h-[300px]"
            alt=""
          />
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-[30px] md:py-[80px]">
        <div className=" flex flex-col justify-center items-center text-center">
          <h2 className="text-white pb-5 text-[60px] font-medium">
            Trusted by Millions, Built for You
          </h2>
          <div className="flex justify-between gap-10">
            <div>
              <p className="text-white">Total Downloads</p>
              <h2 className="text-[64px] font-extrabold text-white">29.6M</h2>
              <p className="text-white">21% more than last month</p>
            </div>
            <div>
              <p className="text-white">Total Reviews</p>
              <h2 className="text-[64px] font-extrabold text-white">906K</h2>
              <p className="text-white">46% more than last month</p>
            </div>
            <div>
              <p className="text-white">Active Apps</p>
              <h2 className="text-[64px] font-extrabold text-white">132+</h2>
              <p className="text-white">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>
      <div className="py-10">
        <div className="text-center">
          <h2 className="text-[48px] font-bold pb-2">Trending Apps</h2>
          <p className="text-[20px] text-[#627382]">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        <div className="max-w-screen-xl mx-auto w-full grid grid-cols-4 gap-4 mt-10">
          {featuredProducts.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </div>
      </div>
      <div className="flex justify-center items-center py-7">
        <NavLink
          to="/Apps"
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-[white] p-4"
        >
          Show All
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
