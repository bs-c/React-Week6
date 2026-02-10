import { createHashRouter } from "react-router-dom";

import Home from "./views/front/Home";
import Product from "./views/front/Products";
import Cart from "./views/front/Cart";
import SingleProduct from "./views/front/SingleProduct";
import Checkout from "./views/front/Checkout";
import Login from "./views/Login";
import DashboardProducts from "./views/DashboardProducts";

import Navbar from "./layout/Navbar";

export const router = createHashRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Product />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "admin/product",
        element: <DashboardProducts />,
      },
    ],
  },
]);
