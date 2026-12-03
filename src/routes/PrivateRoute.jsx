import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

export default function PrivateRoute({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <p className="py-12 text-center text-gray-500">Loading...</p>;
    if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

    return children;
}