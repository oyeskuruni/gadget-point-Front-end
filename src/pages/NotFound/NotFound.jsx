import { Link, useNavigate, useLocation, useRouteError, isRouteErrorResponse } from "react-router";

export default function NotFound() {
    const navigate = useNavigate();
    const error = useRouteError?.();
    const location = useLocation();

    // errorElement hishabe use hole: 404 na hoye onno error hole message dekhabe
    const isRouteError = error && isRouteErrorResponse(error);
    const is404 = !error || (isRouteError && error.status === 404);

    return (
        <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <div className="max-w-md text-center">
                <p className="text-7xl font-extrabold tracking-tight text-orange-600">
                    {is404 ? "404" : isRouteError ? error.status : "Oops"}
                </p>

                <h1 className="mt-4 text-2xl font-semibold text-gray-900">
                    {is404 ? "Page pawa jayni" : "Kichu ekta vul hoyeche"}
                </h1>
                <p className="mt-2 text-xs text-gray-400">URL: {location.pathname}</p>

                <p className="mt-2 text-sm text-gray-500">
                    {is404
                        ? "Tumi je page ta khujcho seta nei, ba link ta bodle geche."
                        : "Abar try koro, na hole home page e fire jao."}
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="rounded-md border border-gray-300 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-orange-400"
                    >
                        Back
                    </button>
                    <Link
                        to="/"
                        className="rounded-md bg-orange-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-700"
                    >
                        Home e jao
                    </Link>
                    <Link
                        to="/products"
                        className="rounded-md border border-orange-600 px-6 py-2.5 text-sm font-medium text-orange-600 transition-colors hover:bg-orange-50"
                    >
                        Products dekho
                    </Link>
                </div>
            </div>
        </div>
    );
}