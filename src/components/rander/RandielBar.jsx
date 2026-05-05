import {
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Sample data
const data = [
  { name: "18-24", uv: 31.47, fill: "#8884d8" },
  { name: "25-29", uv: 26.69, fill: "#83a6ed" },
  { name: "30-34", uv: 15.69, fill: "#8dd1e1" },
  { name: "35-39", uv: 8.22, fill: "#82ca9d" },
  { name: "40-49", uv: 8.63, fill: "#a4de6c" },
  { name: "50+", uv: 2.63, fill: "#d0ed57" },
  { name: "unknown", uv: 6.67, fill: "#ffc658" },
];

const legendStyle = {
  top: "50%",
  right: 0,
  transform: "translate(0, -50%)",
  lineHeight: "24px",
};

const SimpleRadialBarChart = () => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="20%"
          outerRadius="90%"
          barSize={12}
          data={data}
        >
          <RadialBar
            dataKey="uv"
            background
            label={{ position: "insideStart", fill: "#fff" }}
          />

          <Tooltip />
          <Legend iconSize={10} layout="vertical" wrapperStyle={legendStyle} />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimpleRadialBarChart;