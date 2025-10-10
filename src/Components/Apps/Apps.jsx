import React, { useState } from "react";
import useProducts from "../../Hook/useProducts";
import Product from "../Product/Product";
import { Outlet, useLocation } from "react-router";
import ErrorApps from "../Error/ErrorAppsPage";

const Apps = () => {
  const { products } = useProducts();
  const [search, setSearch] = useState("");

  const location = useLocation();

  const invalidAppsPath =
    location.pathname !== "/Apps" && location.pathname.startsWith("/Apps/");
  if (invalidAppsPath) {
    return <ErrorApps />;
  }

  const item = search.trim().toLocaleLowerCase();
  const searchProducts = item
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(item)
      )
    : products;
  return (
    <div className="bg-[#efeeee]">
      <div className=" flex flex-col justify-center items-center text-center pt-10 mb-7">
        <h2 className="text-3xl font-bold">Our All Applications</h2>
        <p className="text-sm text-[#627382] pt-4">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="max-w-screen-xl mx-auto w-full  flex justify-between items-center">
        <p>({searchProducts.length}) Apps Found</p>
        <div>
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              required
              placeholder="Search Apps"
            />
          </label>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto w-full grid grid-cols-4 gap-4 pt-10 pb-10">
        {searchProducts.length === 0 ? (
          <p className="col-span-4 text-center text-3xl font-semibold flex items-center justify-center min-h-[200px] text text-[#797979]">
            No App Found.....
          </p>
        ) : (
          searchProducts.map((product) => (
            <Product key={product.id} product={product} />
          ))
        )}
      </div>
      <Outlet />
    </div>
  );
};

export default Apps;
