import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { loginSchema, type LoginInput } from "@/schemas/auth";

export default function LoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginInput) => {
    console.log("logging in", data.email);
    navigate("/estimate");
  };

  return (
    <div className="flex items-center justify-center px-5 py-20">
      <div className="bg-white p-10 rounded-xl border border-slate-200 w-full max-w-md shadow-sm">
        <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
        <p className="text-slate-500 text-sm mb-7">
          Log in to access your estimates and the analytics dashboard.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              className={`w-full px-3 py-2.5 border rounded-md text-sm outline-none focus:border-brand-600 ${
                errors.email ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              {...register("password")}
              className={`w-full px-3 py-2.5 border rounded-md text-sm outline-none focus:border-brand-600 ${
                errors.password ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.password && (
              <p className="text-red-600 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center mb-5">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" defaultChecked className="accent-brand-600" />
              Keep me signed in
            </label>
            <a href="#" className="text-brand-600 text-sm">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-brand-600 text-white rounded-md font-semibold text-sm hover:bg-brand-700 disabled:opacity-60"
          >
            Log in
          </button>
        </form>

        <div className="text-center text-slate-500 text-sm my-5">or</div>
        <div className="text-center text-slate-600 text-sm">
          Don't have an account?{" "}
          <Link to="/register" className="text-brand-600 font-medium">
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
}
