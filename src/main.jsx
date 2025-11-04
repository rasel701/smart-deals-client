import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./components/Home/Home.jsx";
import AllProducts from "./components/Products/AllProducts.jsx";
import AuthContext from "./context/AuthContext.jsx";
import MyProducts from "./components/MyProducts/MyProducts.jsx";
import MyBids from "./components/MyBids/MyBids.jsx";
import CreateProduct from "./components/CreateProduct/CreateProduct.jsx";
import RegisterUser from "./Pages/RegisterUser.jsx";
import axios from "axios";
import ProductDetails from "./components/ProductDetails/ProductDetails.jsx";
import Loading from "./components/Loading/Loading.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    hydrateFallbackElement: <Loading />,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => await axios("http://localhost:3000/products"),
      },
      {
        path: "/allProduct",
        Component: AllProducts,
      },
      {
        path: "/myProducts",
        Component: MyProducts,
      },
      {
        path: "/myBids",
        Component: MyBids,
        loader: async () => await axios("http://localhost:3000/products"),
      },
      {
        path: "/createProduct",
        Component: CreateProduct,
      },
      {
        path: "/createUser",
        Component: RegisterUser,
      },
      {
        path: "/productDetails/:id",
        element: <ProductDetails />,
        loader: async ({ params }) =>
          await axios(`http://localhost:3000/products/${params.id}`),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContext>
      <RouterProvider router={router} />
    </AuthContext>
  </StrictMode>
);
