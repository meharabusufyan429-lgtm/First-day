import React from "react";
import { PieChart, Pie } from "recharts";

const data = [
  { name: "Group A", value: 400, fill: "#0088FE" },
  { name: "Group B", value: 300, fill: "#00C49F" },
  { name: "Group C", value: 300, fill: "#FFBB28" },
  { name: "Group D", value: 200, fill: "#FF8042" },
];

// Reusable Pie
const MyPie = () => (
  <Pie
    data={data}
    dataKey="value"
    outerRadius={80}
    innerRadius={50}
  />
);

const FlexPieCharts = () => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      
      {/* Chart 1 */}
      <div style={{ width: 250 }}>
        <PieChart width={250} height={250}>
          <MyPie />
        </PieChart>
        <p style={{ textAlign: "center" }}>Flex Box</p>
      </div>

      {/* Chart 2 */}
      <div style={{ width: 250 }}>
        <PieChart width={250} height={250}>
          <MyPie />
        </PieChart>
        <p style={{ textAlign: "center" }}>Max Width</p>
      </div>

      {/* Chart 3 */}
      <div style={{ width: 250 }}>
        <PieChart width={250} height={250}>
          <MyPie />
        </PieChart>
        <p style={{ textAlign: "center" }}>Fixed Size</p>
      </div>

    </div>
  );
};

export default FlexPieCharts;