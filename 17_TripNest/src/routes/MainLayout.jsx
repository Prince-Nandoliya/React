import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarComponents from "../components/ui/NavBar";
import Footer from "../components/ui/Footer";

const MainLayout = () => {
  const { pathname, hash } = useLocation();
  const hideFooter = pathname === "/login";

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <NavbarComponents />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

export default MainLayout;
