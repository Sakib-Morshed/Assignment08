import React, { useState } from "react";
import { loadWishlist, removeFromWishlist } from "../../Utils/localStorage";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { toast } from "react-toastify";

const Installation = () => {
  const [wishlist, setWishlist] = useState(() => loadWishlist());
  const [sortOrder, setSortOrder] = useState("none");

  if (!wishlist.length) return <p>No Apps Found..</p>;

  const sortedItem = (() => {
    if (sortOrder === "price-asc") {
      return [...wishlist].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "price-desc") {
      return [...wishlist].sort((a, b) => b.downloads - a.downloads);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    // remove from localstorage
    toast("UnInstalled successfully");
    removeFromWishlist(id);
    // for ui instant update
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <div className="bg-[#efeeee]">
      <div>
        <div className=" flex flex-col justify-center items-center text-center pt-10 mb-7">
          <h2 className="text-3xl font-bold">Your Installed Apps</h2>
          <p className="text-sm text-[#627382] pt-4">
            Explore All Trending Apps on the Market developed by us{" "}
          </p>
        </div>
        <div className="max-w-screen-xl mx-auto w-full  flex justify-between items-center pb-8">
          <p>({sortOrder.length}) Apps Found</p>
          <div>
            <label className="form-control w-full max-w-xs">
              <select
                className="select select-bordered"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="none">Sort by price</option>
                <option value="price-asc">Low-&gt;High</option>
                <option value="price-desc">High-&gt;Low</option>
              </select>
            </label>
          </div>
        </div>
      </div>
      <div>
        <div className="space-y-3 pb-8 max-w-screen-xl mx-auto w-full">
          {sortedItem.map((p) => (
            <div
              key={p.id}
              className="card card-side bg-base-100 shadow border"
            >
              <div className="flex gap-[700px]">
                <div className="flex gap-2">
                  <figure>
                    <img
                      className="w-35 h-20 m-4 rounded-xl"
                      src={p.image}
                      alt={p.title}
                    />
                  </figure>
                  <div className="flex flex-col justify-center items-center">
                    <h3 className="">{p.title}</h3>
                    <div className="flex gap-4">
                      <p className="flex gap-1 items-center text-[#00D390]">
                        <MdOutlineFileDownload /> {p.downloads}
                      </p>
                      <p className="flex gap-1 items-center text-[#FF8811]">
                        <FaStar />
                        {p.ratingAvg}
                      </p>
                      <p className="">258 MB</p>
                    </div>
                  </div>
                </div>

                <div className=" flex items-center">
                  <button
                    onClick={() => handleRemove(p.id)}
                    className="btn text-white bg-[#00D390]"
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
