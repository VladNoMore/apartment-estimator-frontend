import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  estimationRequestSchema,
  SECTORS,
  CONDITIONS,
  conditionLabels,
  type EstimationRequest,
} from "@/schemas/estimation";

export default function EstimateFormPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EstimationRequest>({
    resolver: zodResolver(estimationRequestSchema),
    defaultValues: {
      surfaceArea: 62,
      rooms: 2,
      floor: 4,
      totalFloors: 9,
      constructionYear: 2008,
      sector: "Buiucani",
      condition: "modern_repair",
    },
  });

  const condition = watch("condition");

  const onSubmit = async (data: EstimationRequest) => {
    navigate("/estimate/result", { state: { input: data } });
  };

  return (
    <div className="max-w-6xl mx-auto px-8 py-10">
      <div className="mb-7">
        <h1 className="text-3xl font-bold mb-1.5">Apartment price estimation</h1>
        <p className="text-slate-500 text-sm">
          Fill in the seven attributes below. The model returns a
          price-per-square-metre estimate together with a 90% confidence
          interval.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_320px] gap-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-xl border border-slate-200"
        >
          <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase mb-3.5">
            Apartment characteristics
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <Field label="Total surface area (m²)" required error={errors.surfaceArea?.message}>
              <input
                type="number"
                {...register("surfaceArea")}
                className="form-input"
              />
            </Field>
            <Field label="Number of rooms" required error={errors.rooms?.message}>
              <input type="number" {...register("rooms")} className="form-input" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <Field label="Floor" required error={errors.floor?.message}>
              <input type="number" {...register("floor")} className="form-input" />
            </Field>
            <Field
              label="Total floors of building"
              required
              error={errors.totalFloors?.message}
            >
              <input
                type="number"
                {...register("totalFloors")}
                className="form-input"
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <Field
              label="Construction year"
              required
              error={errors.constructionYear?.message}
            >
              <input
                type="number"
                {...register("constructionYear")}
                className="form-input"
              />
            </Field>
            <Field label="City sector" required error={errors.sector?.message}>
              <select {...register("sector")} className="form-input">
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <hr className="my-6 border-slate-200" />

          <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase mb-3.5">
            Condition
          </p>
          <Field
            label="Self-assessed condition"
            required
            error={errors.condition?.message}
            help="Pick the option that best describes the current state of the apartment."
          >
            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setValue("condition", c, { shouldValidate: true })}
                  className={`px-4 py-1.5 rounded-full text-sm border transition ${
                    condition === c
                      ? "bg-brand-800 text-white border-brand-800"
                      : "bg-white text-slate-600 border-slate-300 hover:border-slate-400"
                  }`}
                >
                  {conditionLabels[c]}
                </button>
              ))}
            </div>
          </Field>

          <div className="flex gap-3 justify-end mt-7">
            <button
              type="reset"
              className="px-5 py-2.5 bg-white text-slate-600 border border-slate-300 rounded-md text-sm hover:bg-slate-50"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-brand-600 text-white rounded-md font-semibold text-sm hover:bg-brand-700 disabled:opacity-60"
            >
              Estimate price
            </button>
          </div>
        </form>

        <aside className="bg-white border border-slate-200 rounded-xl p-6 h-fit">
          <h3 className="font-semibold mb-3">How the estimate is computed</h3>
          <p className="text-sm text-slate-500 leading-relaxed mb-3.5">
            The seven values you provide are passed to an ensemble of XGBoost
            and CatBoost regressors trained on the latest scraped listings.
          </p>
          {[
            "Estimate is in EUR per m²",
            "Includes a 90% confidence interval",
            "Returns in under 2 seconds",
            "Latest training run: today",
          ].map((b) => (
            <div key={b} className="flex items-start gap-2.5 mb-2.5 text-sm text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-1.5 flex-shrink-0" />
              <span>{b}</span>
            </div>
          ))}
        </aside>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 14px;
          outline: none;
          background: white;
        }
        .form-input:focus {
          border-color: #2563eb;
        }
      `}</style>
    </div>
  );
}

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  help?: string;
  children: React.ReactNode;
}
const Field = ({ label, required, error, help, children }: FieldProps) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1.5">
      {label}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
    {children}
    {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    {!error && help && <p className="text-slate-400 text-xs mt-1">{help}</p>}
  </div>
);
