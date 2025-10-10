import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "./Components/Layout/MainLayout.jsx";
import Home from "./Components/Home/Home.jsx";
import Apps from "./Components/Apps/Apps.jsx";
import Installation from "./Components/Installation/Installation.jsx";
import CardDetails from "./Components/CardDetails/CardDetails.jsx";
import ErrorPage from "./Components/Error/ErrorPage.jsx";
import ErrorApps from "./Components/Error/ErrorAppsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading....</p>,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "Apps",
        element: <Apps />,
        children: [
          {
            path: "*",
            element: <ErrorApps />,
          },
        ],
      },
      {
        path: "/Installation",
        element: <Installation />,
      },
      {
        path: "/CardDetails/:id",
        element: <CardDetails />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>
);
