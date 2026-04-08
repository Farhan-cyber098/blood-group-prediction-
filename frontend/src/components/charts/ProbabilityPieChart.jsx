import { Pie } from "react-chartjs-2";

export function ProbabilityPieChart({ probabilities }) {
  const labels = Object.keys(probabilities || {});
  const values = Object.values(probabilities || {}).map((value) => value * 100);
  return (
    <Pie
      data={{
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: [
              "#2b8f94",
              "#53adae",
              "#88cac7",
              "#b6e0de",
              "#f97360",
              "#fdaf9f",
              "#1d5960",
              "#9bc5c6",
            ],
          },
        ],
      }}
      options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
    />
  );
}
