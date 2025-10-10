import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import { Outlet, useLocation } from "react-router";
import Footer from "../Footer/Footer";
import { ToastContainer } from "react-toastify";
import Loader from "../Loader/Loader";

const MainLayout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [location]);
  return (
    <div className="flex flex-col min-h-screen">
      <Header></Header>
      <div className="  flex-1">
        {isLoading ? <Loader /> : <Outlet />}
        <ToastContainer />
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
