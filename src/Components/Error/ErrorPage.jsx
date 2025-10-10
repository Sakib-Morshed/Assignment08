import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const ErrorPage = () => {
  return (
    <div>
      <Header></Header>
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="font-bold text-3xl">404</h2>
        <p className="text-xl font-medium pt-7">Oops Page not Found !</p>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default ErrorPage;
