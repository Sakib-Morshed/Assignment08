import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useProducts from "../../Hook/useProducts";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { TbFileLike } from "react-icons/tb";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { loadWishlist, updateList } from "../../Utils/localStorage";

const CardDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => String(p.id) === id);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const wishlist = loadWishlist();
    const exists = wishlist.some((p) => String(p.id) === id);
    setIsInstalled(exists);
  }, [id]);
  if (loading) return <p>Loading...</p>;
  const {
    title,
    image,
    downloads,
    companyName,
    ratingAvg,
    reviews,
    ratings,
    description,
  } = product;

  const handleInstall = () => {
    toast("Successfully Installed");
    updateList(product);
    setIsInstalled(true);
  };
  return (
    <div className="bg-[#efeeee] min-h-screen">
      <div className="flex gap-12 max-w-screen-xl mx-auto pt-10 pb-10 border-b border-b-amber-700">
        <div>
          <img className="h-[370px] w-[350px]" src={image} alt="" />
        </div>
        <div>
          <div className="pt-4 border-b border-b-amber-700 w-full">
            <h2 className="text-2xl font-bold">{title}</h2>
            <br />
            <p className="text-md pb-4 text-[#627382]">
              Developed by <span className="text-[#9F62F2]">{companyName}</span>
            </p>
          </div>
          <br />
          <div className="grid grid-cols-3 items-center justify-center gap-7">
            <div>
              <MdOutlineFileDownload className="ml-6 w-10 h-10" />
              <br />
              <p>Downloads</p>
              <br />
              <span className="text-[40px] font-extrabold">{downloads}</span>
            </div>
            <div>
              <FaStar className="ml-6 w-10 h-10" />
              <br />
              <p>Average Ratings</p>
              <br />
              <span className="text-[40px] font-extrabold">{ratingAvg}</span>
            </div>
            <div>
              <TbFileLike className="ml-6 w-10 h-10 mb-7" />
              <p>Total Reviews</p>
              <br />
              <span className="text-[40px] font-extrabold">{reviews}</span>
            </div>
          </div>
          <div>
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className="text-white text-[20px] font-semibold bg-[#00D390] p-3 rounded-sm cursor-pointer"
            >
              {isInstalled ? "Installed" : "Install Now (291MB)"}
            </button>
          </div>
        </div>
      </div>
      {/* Chart start */}
      <div>
        <div style={{ width: "100%", height: 400 }}>
          <h3 className="font-bold ps-28 text-2xl">Ratings</h3>
          <ResponsiveContainer>
            <BarChart
              data={ratings || []}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar
                dataKey="count"
                fill="#FF9900"
                barSize={30}
                radius={[5, 5, 5, 5]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Chart End */}
      <div className="pt-10 pb-10">
        <h2 className="font-bold ps-28 text-2xl">Description</h2>
        <p className="text-sm text-[#627382] ps-28">{description}</p>
      </div>
    </div>
  );
};

export default CardDetails;
