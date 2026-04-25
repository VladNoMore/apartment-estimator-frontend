import { useLocation, Link, Navigate } from "react-router-dom";
import {
  conditionLabels,
  type EstimationRequest,
} from "@/schemas/estimation";

export default function EstimateResultPage() {
  const location = useLocation();
  const input = (location.state as { input?: EstimationRequest } | null)?.input;

  if (!input) {
    return <Navigate to="/estimate" replace />;
  }

  // Mock result computed from the input. The real version calls the backend.
  const pricePerSqm = 1685;
  const totalPrice = pricePerSqm * input.surfaceArea;
  const ciLower = 1510;
  const ciUpper = 1860;
  const xgboost = 1670;
  const catboost = 1700;

  return (
    <div className="max-w-6xl mx-auto px-8 py-8 pb-12">
      <Link
        to="/estimate"
        className="text-brand-600 text-sm hover:underline mb-4 inline-block"
      >
        ← Back to estimation form
      </Link>

      <div className="bg-gradient-to-br from-brand-800 to-brand-600 text-white p-10 rounded-2xl mb-7 relative overflow-hidden">
        <div className="text-xs uppercase tracking-wider opacity-90 mb-2">
          Estimated price per square metre
        </div>
        <div className="text-6xl font-bold mb-1.5">
          {pricePerSqm.toLocaleString("fr-FR").replace(",", " ")}{" "}
          <span className="text-2xl font-medium opacity-90">EUR / m²</span>
        </div>
        <div className="flex gap-8 mt-5 pt-5 border-t border-white/20">
          <Block
            label="Total estimated price"
            value={`${totalPrice.toLocaleString("fr-FR").replace(",", " ")} EUR`}
          />
          <Block label="Surface area" value={`${input.surfaceArea} m²`} />
          <Block label="Computed in" value="0.84 s" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        <Panel title="90% confidence interval" sub="The true price is expected to fall within this range with 90% probability.">
          <div className="relative h-2 bg-brand-100 rounded-full my-5">
            <div className="absolute left-1/4 right-1/4 top-0 bottom-0 bg-brand-600 rounded-full" />
            <div className="absolute left-1/2 -top-1.5 w-1 h-5 bg-brand-900 -translate-x-1/2 rounded-sm" />
          </div>
          <div className="flex justify-between text-sm text-slate-700">
            <span>
              Lower: <strong className="text-slate-900">{ciLower} EUR/m²</strong>
            </span>
            <span>
              Point: <strong className="text-slate-900">{pricePerSqm} EUR/m²</strong>
            </span>
            <span>
              Upper: <strong className="text-slate-900">{ciUpper} EUR/m²</strong>
            </span>
          </div>
        </Panel>

        <Panel title="Per-model predictions" sub="Headline figure is the average of the two ensemble members.">
          <div className="grid grid-cols-2 gap-3">
            <ModelBox name="XGBoost" value={xgboost} delta={xgboost - pricePerSqm} />
            <ModelBox name="CatBoost" value={catboost} delta={catboost - pricePerSqm} />
          </div>
        </Panel>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="font-semibold mb-4">Inputs used for this estimate</h3>
        <Row k="Surface area" v={`${input.surfaceArea} m²`} />
        <Row k="Number of rooms" v={String(input.rooms)} />
        <Row k="Floor / total floors" v={`${input.floor} / ${input.totalFloors}`} />
        <Row k="Construction year" v={String(input.constructionYear)} />
        <Row k="City sector" v={input.sector} />
        <Row k="Condition" v={conditionLabels[input.condition]} last />
      </div>

      <div className="flex gap-3 mt-6">
        <Link
          to="/estimate"
          className="px-5 py-2.5 bg-white text-brand-600 border border-brand-600 rounded-md text-sm font-medium hover:bg-brand-50"
        >
          ← New estimation
        </Link>
        <button className="px-5 py-2.5 bg-brand-600 text-white rounded-md text-sm font-semibold hover:bg-brand-700">
          Save to history
        </button>
      </div>
    </div>
  );
}

const Block = ({ label, value }: { label: string; value: string }) => (
  <div className="text-sm opacity-90">
    {label}
    <strong className="block text-xl text-white opacity-100 mt-0.5">
      {value}
    </strong>
  </div>
);

const Panel = ({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-slate-200 rounded-xl p-6">
    <h3 className="font-semibold mb-1">{title}</h3>
    <p className="text-xs text-slate-400 mb-4">{sub}</p>
    {children}
  </div>
);

const ModelBox = ({
  name,
  value,
  delta,
}: {
  name: string;
  value: number;
  delta: number;
}) => (
  <div className="border border-slate-200 rounded-lg p-4">
    <div className="text-xs text-slate-500 font-medium mb-1">{name}</div>
    <div className="text-xl font-bold">{value} EUR/m²</div>
    <div className="text-xs text-green-600 mt-1">
      {delta > 0 ? "+" : ""}
      {delta} EUR vs ensemble
    </div>
  </div>
);

const Row = ({ k, v, last }: { k: string; v: string; last?: boolean }) => (
  <div
    className={`flex justify-between py-2 text-sm ${
      last ? "" : "border-b border-dashed border-slate-200"
    }`}
  >
    <span className="text-slate-500">{k}</span>
    <span className="text-slate-900 font-medium">{v}</span>
  </div>
);
