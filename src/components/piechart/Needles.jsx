import React from "react";
import { PieChart, Pie, Cell } from "recharts";

const data = [
  { name: "Low", value: 30, color: "#ff0000" },
  { name: "Medium", value: 40, color: "#00ff00" },
  { name: "High", value: 30, color: "#0000ff" },
];

// 🔥 change this value (0–100)
const value = 70;

// Needle
const Needle = ({ cx, cy, value }) => {
  const angle = 180 - (value * 180) / 100; // convert % → angle
  const length = 80;

  const x = cx + length * Math.cos((Math.PI * angle) / 180);
  const y = cy - length * Math.sin((Math.PI * angle) / 180);

  return (
    <g>
      {/* center dot */}
      <circle cx={cx} cy={cy} r={5} fill="#333" />

      {/* needle */}
      <line
        x1={cx}
        y1={cy}
        x2={x}
        y2={y}
        stroke="#333"
        strokeWidth={3}
      />
    </g>
  );
};

const GaugeChart = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <PieChart width={300} height={180}>
        
        {/* Half Pie */}
        <Pie
          data={data}
          dataKey="value"
          startAngle={180}
          endAngle={0}
          cx={150}
          cy={150}
          innerRadius={60}
          outerRadius={100}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>

        {/* Needle */}
        <Needle cx={150} cy={150} value={value} />

      </PieChart>

      <h3>{value}%</h3>
    </div>
  );
};

export default GaugeChart;