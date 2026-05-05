import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "A", value: 400 },
  { name: "B", value: 300 },
  { name: "C", value: 300 },
  { name: "D", value: 200 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const GradientPieChart = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <PieChart width={400} height={400}>

        {/* Gradient definitions */}
        <defs>
          {COLORS.map((color, i) => (
            <radialGradient key={i} id={`grad${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={color} stopOpacity={1} />
            </radialGradient>
          ))}
        </defs>

        {/* Pie */}
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={120}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={`url(#grad${index})`} />
          ))}
        </Pie>

        <Tooltip />

      </PieChart>
    </div>
  );
};

export default GradientPieChart;