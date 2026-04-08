import { Bar } from "react-chartjs-2";

export function ProbabilityBarChart({ probabilities }) {
  const labels = Object.keys(probabilities || {});
  const values = Object.values(probabilities || {}).map((value) => value * 100);

  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: "Probability (%)",
            data: values,
            backgroundColor: labels.map((_, index) =>
              index === values.indexOf(Math.max(...values)) ? "#f97360" : "#2b8f94"
            ),
            borderRadius: 14,
          },
        ],
      }}
      options={{
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } },
      }}
    />
  );
}
