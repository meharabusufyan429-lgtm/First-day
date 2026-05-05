import React from "react";
import { PieChart, Pie, Tooltip } from "recharts";

const data = [
  { name: "Group A", value: 400, fill: "#0088FE" },
  { name: "Group B", value: 300, fill: "#00C49F" },
  { name: "Group C", value: 300, fill: "#FFBB28" },
  { name: "Group D", value: 200, fill: "#FF8042" },
];

const DonutChart = () => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <PieChart width={400} height={400}>
        
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          innerRadius={80}     // donut hole
          outerRadius={120}    // size
          paddingAngle={5}     // gap between slices
          cornerRadius={10}    // rounded edges
        />

        <Tooltip />
      </PieChart>
    </div>
  );
};

export default DonutChart;