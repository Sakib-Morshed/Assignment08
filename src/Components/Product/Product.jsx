import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { Link } from "react-router";

const Product = ({ product }) => {
  console.log(product);
  const { image, title, downloads, ratingAvg, id } = product;
  return (
    <Link to={`/CardDetails/${id}`} className="card bg-base-100 w-68 shadow-sm">
      <figure className="p-5">
        <img src={image} alt="Shoes" className="rounded-xl w-full h-[230px] " />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{title}</h2>
      </div>
      <div className="flex justify-between items-center p-2">
        <div className="bg-[#F1F5E8] text-[#00D390] text-sm p-2 ">
          <span className="flex justify-center items-center">
            <MdOutlineFileDownload />
            {downloads}
          </span>
        </div>
        <div className="bg-[#FFF0E1] text-[#FF8811] text-sm p-2">
          <span className="flex justify-center items-center gap-1">
            <FaStar />
            {ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default Product;
