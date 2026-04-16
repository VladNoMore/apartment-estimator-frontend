import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <section className="px-12 pt-20 pb-16 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold leading-tight mb-5">
          Apartment price estimation
          <br />
          for the <span className="text-brand-600">Chișinău</span> market
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-9">
          Get a data-driven price estimate for any apartment in Chișinău in
          under two seconds. Built on a gradient boosting model trained on
          real listings collected daily from the local market.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/estimate"
            className="px-8 py-3.5 bg-brand-600 text-white rounded-lg font-semibold text-base hover:bg-brand-700"
          >
            Estimate my apartment
          </Link>
          <Link
            to="/analytics"
            className="px-8 py-3.5 bg-white text-brand-800 border border-slate-300 rounded-lg font-semibold text-base hover:border-brand-600"
          >
            View market analytics
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-12 py-10 grid grid-cols-3 gap-6">
        {[
          {
            icon: "€",
            title: "Instant valuation",
            text: "Enter seven attributes of the apartment and receive a price-per-square-metre estimate together with a 90% confidence interval.",
          },
          {
            icon: "📊",
            title: "Sector analytics",
            text: "Browse the median price per square metre across the city sectors and follow how the market moved over the last weeks.",
          },
          {
            icon: "🔍",
            title: "Transparent model",
            text: "The methodology page describes the input features, the training data, and the evaluation metrics behind every prediction.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-white p-7 rounded-xl border border-slate-200"
          >
            <div className="w-11 h-11 bg-brand-100 rounded-xl flex items-center justify-center text-xl text-brand-800 font-bold mb-3">
              {f.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{f.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-white py-10 px-12 border-t border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-7 text-center">
          {[
            { num: "12 400+", label: "listings analysed" },
            { num: "5", label: "city sectors covered" },
            { num: "~12% MAPE", label: "model accuracy on test set" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-brand-600">{s.num}</div>
              <div className="text-sm text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
