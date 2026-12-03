import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router";
import useAuth from "../../../hooks/useAuth";

const schema = z
    .object({
        name: z.string().trim().min(1, "Naam din."),
        email: z.string().trim().email("Valid email din."),
        password: z.string().min(6, "Password kompokkhe 6 character."),
        confirmPassword: z.string(),
    })
    .refine((v) => v.password === v.confirmPassword, {
        path: ["confirmPassword"],
        message: "Password mile nai.",
    });

export default function Register() {
    const { register: signup } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });

    const onSubmit = async ({ name, email, password }) => {
        try {
            await signup(name, email, password);
            navigate("/", { replace: true });
        } catch (error) {
            setError("root", {
                message: error.response?.data?.message || "Register korte problem hoyeche.",
            });
        }
    };

    const inputCls =
        "w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500";

    const fields = [
        { name: "name", label: "Name", type: "text", autoComplete: "name" },
        { name: "email", label: "Email", type: "email", autoComplete: "email" },
        { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
        { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
    ];

    return (
        <div className="mx-auto max-w-md px-4 py-12">
            <h1 className="mb-6 text-2xl font-semibold text-gray-900">Register</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {fields.map((f) => (
                    <div key={f.name}>
                        <label className="mb-1 block text-sm font-medium text-gray-700">{f.label}</label>
                        <input
                            type={f.type}
                            autoComplete={f.autoComplete}
                            {...register(f.name)}
                            className={inputCls}
                        />
                        {errors[f.name] && (
                            <p className="mt-1 text-xs text-red-600">{errors[f.name].message}</p>
                        )}
                    </div>
                ))}

                {errors.root && (
                    <p className="text-sm text-red-600" role="alert">{errors.root.message}</p>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-orange-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-50"
                >
                    {isSubmitting ? "Creating account..." : "Register"}
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-600">
                Already account ache?{" "}
                <Link to="/login" className="font-medium text-orange-600 hover:underline">
                    Login koro
                </Link>
            </p>
        </div>
    );
}