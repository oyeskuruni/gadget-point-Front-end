
import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import api from "../../api/axios";
import { useQueryClient } from "@tanstack/react-query";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const queryClient = useQueryClient();

    // Logout
    const logout = useCallback(() => {
        queryClient.clear();
        localStorage.removeItem("token");
        setUser(null);
    }, [queryClient]);

    // Update User Information
    const updateUser = useCallback((patch) => {
        setUser((currentUser) => {
            if (!currentUser) return currentUser;

            return {
                ...currentUser,
                ...patch,
            };
        });
    }, []);

    // Check logged-in user after refresh
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setLoading(false);
            return;
        }

        api.get("/api/auth/me")
            .then(({ data }) => {
                setUser(data.user);
            })
            .catch(() => {
                localStorage.removeItem("token");
                setUser(null);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    // Listen for 401 Unauthorized
    useEffect(() => {
        window.addEventListener("auth:logout", logout);

        return () => {
            window.removeEventListener("auth:logout", logout);
        };
    }, [logout]);

    // Login
    const login = async (email, password) => {
        const { data } = await api.post("/api/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data.user;
    };

    // Register
    const register = async (name, email, password) => {
        const { data } = await api.post("/api/auth/register", {
            name,
            email,
            password,
        });

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data.user;
    };

    // Google Login
    const googleLogin = async (credential) => {
        const { data } = await api.post("/api/auth/google", {
            credential,
        });

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data.user;
    };
    const linkGoogle = async (credential) => {
        const { data } = await api.post("/auth/google/link", {
            credential,
        });

        setUser(data.user);
        return data;
    };

    const authInfo = {
        user,
        loading,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        googleLogin,
        updateUser,
        linkGoogle,
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
