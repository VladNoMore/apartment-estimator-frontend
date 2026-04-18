import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { registerSchema, type RegisterInput } from "@/schemas/auth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: RegisterInput) => {
    // Real API call would go here. For now we just route to verify.
    console.log("registering", data.email);
    navigate("/verify", { state: { email: data.email } });
  };

  return (
    <div className="flex items-center justify-center px-5 py-16">
      <div className="bg-white p-10 rounded-xl border border-slate-200 w-full max-w-md shadow-sm">
        <h2 className="text-2xl font-bold mb-2">Create an account</h2>
        <p className="text-slate-500 text-sm mb-7">
          Sign up to save your estimates and access the analytics dashboard.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Field
            label="Email"
            type="email"
            placeholder="you@example.md"
            error={errors.email?.message}
            {...register("email")}
          />

          <Field
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            help="At least 8 characters, including a letter and a number."
            {...register("password")}
          />

          <Field
            label="Confirm password"
            type="password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-brand-600 text-white rounded-md font-semibold text-sm hover:bg-brand-700 disabled:opacity-60 mt-2"
          >
            Create account
          </button>
        </form>

        <div className="text-center text-slate-500 text-sm my-5">or</div>
        <div className="text-center text-slate-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-600 font-medium">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  help?: string;
}

const Field = (props: FieldProps) => {
  const { label, error, help, ...rest } = props;
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <input
        {...rest}
        className={`w-full px-3 py-2.5 border rounded-md text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100 ${
          error ? "border-red-500" : "border-slate-300"
        }`}
      />
      {error ? (
        <p className="text-red-600 text-xs mt-1">{error}</p>
      ) : help ? (
        <p className="text-slate-500 text-xs mt-1">{help}</p>
      ) : null}
    </div>
  );
};
