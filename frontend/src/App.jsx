import {createBrowserRouter, RouterProvider} from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Productdetails from "./pages/Productdetails";
import AddProducts from "./Admin/AddProducts";
import EditProduct from "./Admin/EditProduct";
import ProductList from "./Admin/ProductList";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";
import Cart from "./pages/Cart";
import CheckoutAddress from "./pages/CheckoutAddress";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess"

function Layout(){
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "product/:id", element: <Productdetails /> },

      { path: "/admin/products", element: <ProductList /> },
      { path: "/admin/products/add", element: <AddProducts /> },
      { path: "/admin/products/edit/:id", element: <EditProduct /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout", element: <Checkout /> },
      {path: "/checkout-address", element: <CheckoutAddress />},
      {path: "/order-success/:id", element:<OrderSuccess/>}
      
    ],
  },
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  )
}