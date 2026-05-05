import React from "react";
import { PieChart, Pie, Label } from "recharts";

const data = [
  { name: "Group A", value: 400, fill: "#0088FE" },
  { name: "Group B", value: 300, fill: "#00C49F" },
  { name: "Group C", value: 300, fill: "#FFBB28" },
  { name: "Group D", value: 200, fill: "#FF8042" },
];

const MyPie = () => (
  <Pie
    data={data}
    dataKey="value"
    innerRadius={50}
    outerRadius={80}
  />
);

const Card = ({ title }) => (
  <div style={{ border: "1px solid #ddd", padding: 10 }}>
    <PieChart width={200} height={200}>
      <MyPie />
      <Label position="center" fill="#666">
        {title}
      </Label>
    </PieChart>
  </div>
);

const GridPieCharts = () => {
  return (
    <div style={{ padding: 20 }}>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridGap: "10px",
        }}
      >

        {/* big chart (2x2 effect) */}
        <div style={{ gridColumn: "1 / 3", gridRow: "1 / 3" }}>
          <Card title="2x2 Cell" />
        </div>

        {/* small charts */}
        <Card title="1x1 Cell" />
        <Card title="1x1 Cell" />

        {/* full width */}
        <div style={{ gridColumn: "1 / 4" }}>
          <Card title="Full Width" />
        </div>

      </div>
    </div>
  );
};

export default GridPieCharts;