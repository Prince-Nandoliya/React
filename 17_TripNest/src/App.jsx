import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./components/ui/Error";
import ProtectedRoute from "./routes/ProtectedRoute";
import Loading from "./components/ui/Loding";
import MyBookings from "./components/pages/MyBookings";

const MainLayout = lazy(() => import("./routes/MainLayout"));
const Home = lazy(() => import("./components/pages/Home"));
const Trips = lazy(() => import("./components/pages/Trips"));
const TripsDetails = lazy(() => import("./components/pages/TripsDetails"));
const Login = lazy(() => import("./components/pages/Login"));
const Booking = lazy(() => import("./components/pages/Booking"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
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
        element: <ProtectedRoute />,
        children: [
          {
            path: "Booking/:id",
            element: <Booking />,
          },
          {
            path: "my-bookings",
            element: <MyBookings />,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return (
    <Suspense fallback={<Loading />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
