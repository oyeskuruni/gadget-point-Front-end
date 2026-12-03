import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation, useNavigate } from "react-router";
import { GoogleLogin } from "@react-oauth/google";
import useAuth from "../../../hooks/useAuth";

const schema = z.object({
    email: z.string().trim().email("Valid email din."),
    password: z.string().min(6, "Password kompokkhe 6 character."),
});

export default function Login() {
    const { login, googleLogin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";


    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });

    const onSubmit = async ({ email, password }) => {
        try {
            await login(email, password);
            navigate("/", { replace: true });
        } catch (error) {
            setError("root", {
                message: error.response?.data?.message || "Login korte problem hoyeche.",
            });
        }
    };

    const handleGoogle = async (response) => {
        try {
            await googleLogin(response.credential);
            navigate(from, { replace: true });
        } catch (error) {
            console.error("GOOGLE LOGIN ERROR:", error);
            console.log("status:", error.response?.status, "data:", error.response?.data);
            setError("root", {
                message:
                    error.response?.data?.message ||
                    error.message ||
                    "Google login korte problem hoyeche.",
            });
        }
    };

    const inputCls =
        "w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

    return (
        <div className="mx-auto max-w-md px-4 py-12">
            <h1 className="mb-6 text-2xl font-semibold text-gray-900">Login</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" autoComplete="email" {...register("email")} className={inputCls} />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
                    <input
                        type="password"
                        autoComplete="current-password"
                        {...register("password")}
                        className={inputCls}
                    />
                    {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
                </div>

                {errors.root && (
                    <p className="text-sm text-red-600" role="alert">{errors.root.message}</p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-orange-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-50"
                >
                    {isSubmitting ? "Logging in..." : "Login"}
                </button>
            </form>

            {/* Google login */}
            <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">OR</span>
                <div className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="flex justify-center">
                <GoogleLogin
                    onSuccess={handleGoogle}
                    onError={() => setError("root", { message: "Google login failed." })}
                    text="continue_with"
                    shape="rectangular"
                />
            </div>

            <p className="mt-4 text-center text-sm text-gray-600">
                Account nei?{" "}
                <Link to="/register" className="font-medium text-orange-600 hover:underline">
                    Register koro
                </Link>
            </p>
        </div>
    );
}