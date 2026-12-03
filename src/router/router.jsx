
import { createBrowserRouter } from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";

import Home from "../pages/Home/Home";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";

import ProductDetailsPage from "../pages/productsPage/ProductDetailsPage";
import CartPage from "../pages/productsPage/CartPage";

import OrderHistory from "../pages/OrderHistory/OrderHistory";
import OrderTrackingPage from "../pages/OrderTrackingPage/OrderTrackingPage";

import ProductForm from "../components/Admin/ProductForm/ProductForm";
import ProductList from "../components/Products/ProductList";
import AdminProductList from "../components/Admin/AdminProductList/AdminProductList";

import NotFound from "../pages/NotFound/NotFound";

import AdminRoute from "../routes/AdminRoute";
import PrivateRoute from "../routes/PrivateRoute";
import CheckoutPage from './../pages/Checkout/CheckoutPage ';
import ProfilePage from "../pages/Profile/ProfilePage";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
import AdminLayout from "../components/Admin/AdminLayout";
import AdminDashboard from "../components/Admin/AdminDashboard";
import AdminOrders from "../components/Admin/AdminOrders";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },

            // Authentication
            {
                element: <AuthLayout />,
                children: [
                    {
                        path: "login",
                        element: <Login />,
                    },
                    {
                        path: "register",
                        element: <Register />,
                    },
                ],
            },

            // Products
            {
                path: "products",
                element: <ProductList />,
            },
            {
                path: "product/:id",
                element: <ProductDetailsPage />,
            },

            // Admin routes (sidebar layout er bhitore)
            {
                path: "admin",
                element: (
                    <AdminRoute>
                        <AdminLayout />
                    </AdminRoute>
                ),
                children: [
                    { index: true, element: <AdminDashboard /> },
                    { path: "orders", element: <AdminOrders /> },
                    { path: "products", element: <AdminProductList /> },
                    { path: "add-product", element: <ProductForm /> },
                    { path: "edit-product/:id", element: <ProductForm /> },
                ],
            },

            // Private routes
            {
                path: "profile",
                element: (
                    <PrivateRoute>
                        <ProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "cart-page",
                element: (
                    <PrivateRoute>
                        <CartPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "checkout",
                element: (
                    <PrivateRoute>
                        <CheckoutPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "order-success/:orderNumber",
                element: <OrderSuccess />
            },
            {
                path: "order-history",
                element: (
                    <PrivateRoute>
                        <OrderHistory />
                    </PrivateRoute>
                ),
            },
            {
                path: "order-tracking",
                element: (
                    <PrivateRoute>
                        <OrderTrackingPage />
                    </PrivateRoute>
                ),
            },

            // Not found
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);
