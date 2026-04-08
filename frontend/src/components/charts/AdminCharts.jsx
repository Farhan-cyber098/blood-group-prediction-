import { Bar, Line, Pie } from "react-chartjs-2";

export function AdminDistributionChart({ title, dataMap, type = "bar" }) {
  const labels = Object.keys(dataMap || {});
  const values = Object.values(dataMap || {});
  const data = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: [
          "#2b8f94",
          "#53adae",
          "#88cac7",
          "#1d5960",
          "#f97360",
          "#ffbaa7",
          "#a7d9db",
          "#7a9ea2",
        ],
        borderColor: "#2b8f94",
        fill: type === "line",
        tension: 0.35,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    plugins: { legend: { display: type !== "bar" } },
  };

  const ChartComponent = type === "pie" ? Pie : type === "line" ? Line : Bar;
  return <ChartComponent data={data} options={commonOptions} />;
}
