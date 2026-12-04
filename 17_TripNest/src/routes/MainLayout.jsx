import React from "react";
import { Outlet } from "react-router-dom";
import NavbarComponents from "../components/ui/NavBar";

const MainLayout = () => {
  return (
    <>
    <NavbarComponents/>
      <Outlet />
    </>
  );
};

export default MainLayout;
