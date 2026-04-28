export default function MethodologyPage() {
  return (
    <div className="max-w-6xl mx-auto px-8 py-9 pb-14 grid grid-cols-[220px_1fr] gap-9">
      <aside className="sticky top-20 self-start">
        <h4 className="text-xs uppercase text-slate-400 tracking-wider mb-3">
          On this page
        </h4>
        {[
          "Overview",
          "Input features",
          "Training data",
          "Model architecture",
          "Evaluation metrics",
          "Limitations",
        ].map((s, i) => (
          <a
            key={s}
            href="#"
            className={`block px-3 py-1.5 text-sm border-l-2 ${
              i === 0
                ? "text-brand-800 font-semibold border-brand-800 bg-brand-50"
                : "text-slate-600 border-transparent hover:text-slate-900"
            }`}
          >
            {s}
          </a>
        ))}
      </aside>

      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold mb-2">
          How the price prediction is computed
        </h1>
        <p className="text-slate-600 leading-relaxed mb-9">
          This page explains in plain language how the platform turns the
          seven attributes you enter into an apartment price estimate. The
          goal is to make the model transparent enough that you can decide
          for yourself how much weight to give the prediction.
        </p>

        <h2 className="text-2xl font-bold mb-3">Input features</h2>
        <p className="text-slate-700 leading-relaxed mb-3.5">
          The model receives exactly seven values from the form, no more and
          no less. Each one corresponds to a column in the training dataset:
        </p>

        <table className="w-full bg-white border border-slate-200 rounded-lg overflow-hidden mb-6 text-sm">
          <thead className="bg-slate-50">
            <tr className="text-xs uppercase text-slate-500">
              <th className="text-left p-3 font-semibold">Feature</th>
              <th className="text-left p-3 font-semibold">Type</th>
              <th className="text-left p-3 font-semibold">Range</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Surface area", "Numeric", "15 – 250 m²"],
              ["Number of rooms", "Integer", "1 – 6"],
              ["Floor", "Integer", "1 – 25"],
              ["Total floors", "Integer", "2 – 30"],
              ["Construction year", "Integer", "1950 – 2026"],
              ["City sector", "Categorical", "5 sectors of Chișinău"],
              ["Condition", "Categorical", "5 levels"],
            ].map(([f, t, r]) => (
              <tr key={f} className="border-t border-slate-100">
                <td className="p-3 font-semibold text-slate-900">{f}</td>
                <td className="p-3 text-slate-700">{t}</td>
                <td className="p-3 text-slate-700">{r}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-2xl font-bold mb-3">Training pipeline</h2>
        <p className="text-slate-700 leading-relaxed mb-3.5">
          The model is retrained on a regular schedule using the latest
          scraped listings. The pipeline runs through five stages:
        </p>
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 flex items-center gap-2">
          {["Scrape", "Clean", "Feature engineer", "Train ensemble", "Deploy"].map(
            (step, i, arr) => (
              <span key={step} className="contents">
                <span className="flex-1 px-3 py-2 bg-brand-50 border border-brand-100 rounded-md text-center text-xs text-brand-900 font-medium">
                  {step}
                </span>
                {i < arr.length - 1 && (
                  <span className="text-slate-400 text-base">→</span>
                )}
              </span>
            )
          )}
        </div>

        <h2 className="text-2xl font-bold mb-3">Model architecture</h2>
        <p className="text-slate-700 leading-relaxed mb-3.5">
          The headline figure is the average of two gradient boosting
          regressors trained on the same data: an XGBoost model and a
          CatBoost model. Both algorithms work by combining many small
          decision trees, each one correcting the errors of the previous tree.
        </p>
        <p className="text-slate-700 leading-relaxed mb-6">
          Combining two independently trained models reduces the chance that
          a quirk of one algorithm influences the prediction in a way the
          other algorithm would not have produced.
        </p>

        <h2 className="text-2xl font-bold mb-3">Evaluation metrics</h2>
        <div className="grid grid-cols-3 gap-3.5 mb-6">
          {[
            { lab: "MAPE", val: "11.8%", desc: "Mean absolute percentage error on the held-out test set" },
            { lab: "R²", val: "0.84", desc: "Proportion of variance explained by the model" },
            { lab: "Inference", val: "~0.8 s", desc: "Median end-to-end response time" },
          ].map((m) => (
            <div key={m.lab} className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">{m.lab}</div>
              <div className="text-2xl font-bold text-brand-800">{m.val}</div>
              <div className="text-xs text-slate-500 mt-1">{m.desc}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-3">Known limitations</h2>
        <div className="bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 rounded-md p-4 mb-4">
          <p className="text-amber-900 text-sm leading-relaxed">
            <strong>Important:</strong> the prediction is a statistical
            estimate, not a professional valuation. It does not account for
            view, neighbourhood prestige, condition of common areas, or any
            feature outside the seven listed above.
          </p>
        </div>
        <ul className="list-disc ml-6 text-slate-700 leading-relaxed space-y-1.5 text-sm">
          <li>The model is trained only on the city of Chișinău and should not be used for properties elsewhere.</li>
          <li>Apartments with very rare combinations of features may receive less accurate estimates.</li>
          <li>The training data reflects asking prices, not transaction prices, so the prediction tracks asking-price levels.</li>
        </ul>
      </div>
    </div>
  );
}
