import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

export default function AdminRoute({ children }) {
    const { user, loading, isAdmin } = useAuth();
    const location = useLocation();

    if (loading) return <p className="py-12 text-center text-gray-500">Loading...</p>;
    if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
    if (!isAdmin) return <Navigate to="/" replace />;

    return children;
}