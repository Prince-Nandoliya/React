import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./routes/MainLayout";
import Home from "./components/pages/Home";
import Trips from "./components/pages/Trips";
import TripsDetails from "./components/pages/TripsDetails";
import Login from "./components/pages/Login";
import Booking from "./components/pages/Booking";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "Trips",
          element: <Trips />,
        },
        {
          path: "/trips/:id",
          element: <TripsDetails />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "Booking/:id",
          element: <Booking />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};

export default App;
