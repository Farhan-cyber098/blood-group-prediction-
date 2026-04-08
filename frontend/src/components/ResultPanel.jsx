import { RESULT_DISCLAIMER } from "../constants/bloodGroups";
import { ProbabilityBarChart } from "./charts/ProbabilityBarChart";
import { ProbabilityPieChart } from "./charts/ProbabilityPieChart";
import { Button } from "./ui/Button";

export function ResultPanel({ result }) {
  if (!result) return null;

  const sortedProbabilities = Object.entries(result.probabilities).sort((a, b) => b[1] - a[1]);
  const pattern = result.fingerprint_analysis;

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 lg:p-8">
        <div className="grid gap-6 xl:grid-cols-[1.3fr,1fr]">
          <div>
            <div className="inline-flex rounded-full bg-coral/10 px-4 py-2 text-sm font-bold text-coral">
              Predictive Result
            </div>
            <h3 className="mt-4 font-display text-3xl font-bold">{result.predicted_blood_group}</h3>
            <p className="mt-2 text-slate-600">
              Confidence score: <span className="font-bold">{(result.confidence * 100).toFixed(2)}%</span>
            </p>
            {pattern ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-brand-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-700">
                    Fingerprint Type
                  </p>
                  <p className="mt-2 text-2xl font-bold text-ink">{pattern.fingerprint_type}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                    Simulated Blood Group
                  </p>
                  <p className="mt-2 text-2xl font-bold text-ink">{result.predicted_blood_group}</p>
                </div>
              </div>
            ) : null}
            <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
              {result.disclaimer || RESULT_DISCLAIMER}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-500">Original fingerprint</p>
                <img
                  src={result.original_image_url}
                  alt="Original fingerprint"
                  className="mt-3 h-40 w-full rounded-2xl object-cover"
                />
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-500">Processed preview</p>
                <img
                  src={result.processed_image_url}
                  alt="Processed fingerprint"
                  className="mt-3 h-40 w-full rounded-2xl object-cover"
                />
              </div>
              {pattern?.analysis_image_url ? (
                <div className="rounded-3xl bg-slate-50 p-4 sm:col-span-2">
                  <p className="text-sm font-medium text-slate-500">Pattern analysis overlay</p>
                  <img
                    src={pattern.analysis_image_url}
                    alt="Fingerprint pattern analysis"
                    className="mt-3 h-44 w-full rounded-2xl object-cover"
                  />
                </div>
              ) : null}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => window.print()}>
                Print Result
              </Button>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="font-semibold">Probability cards</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {sortedProbabilities.map(([group, probability], index) => (
                <div
                  key={group}
                  className={`rounded-2xl border p-4 ${
                    index === 0 ? "border-coral bg-coral/5" : "border-slate-200 bg-white"
                  }`}
                >
                  <p className="text-sm text-slate-500">{group}</p>
                  <p className="mt-2 text-2xl font-bold">{(probability * 100).toFixed(2)}%</p>
                </div>
              ))}
            </div>
            {pattern ? (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-ink">Pattern analysis metrics</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Ridge density</p>
                    <p className="mt-1 font-bold">{(pattern.ridge_density * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Center density</p>
                    <p className="mt-1 font-bold">{(pattern.center_density * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Symmetry score</p>
                    <p className="mt-1 font-bold">{(pattern.symmetry_score * 100).toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Detected contours</p>
                    <p className="mt-1 font-bold">{pattern.contour_count}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass-card p-6">
          <p className="mb-4 font-display text-xl font-bold">Probability Bar Chart</p>
          <ProbabilityBarChart probabilities={result.probabilities} />
        </div>
        <div className="glass-card p-6">
          <p className="mb-4 font-display text-xl font-bold">Probability Pie Chart</p>
          <ProbabilityPieChart probabilities={result.probabilities} />
        </div>
      </div>
    </div>
  );
}
