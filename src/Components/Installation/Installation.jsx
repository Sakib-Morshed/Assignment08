import React, { useState } from "react";
import { loadWishlist, removeFromWishlist } from "../../Utils/localStorage";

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
    removeFromWishlist(id);
    // for ui instant update
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <div>
      <div>
        <h2>This is installation page</h2>
        <p>{wishlist.length}</p>
      </div>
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
      <div>
        <div className="space-y-3">
          {sortedItem.map((p) => (
            <div
              key={p.id}
              className="card card-side bg-base-100 shadow border"
            >
              <figure>
                <img
                  className="w-40 h-28 object-cover"
                  src={p.image}
                  alt={p.title}
                />
              </figure>
              <div className="card-body">
                <h3 className="card-title">{p.title}</h3>
                <p className="text-base-content/70">{p.reviews}</p>
              </div>
              <div className="pr-4 flex items-center gap-3">
                <div className="font-semibold">${p.downloads}</div>
                <button
                  onClick={() => handleRemove(p.id)}
                  className="btn btn-outline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
