import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "TEST 1", first: [0, 3], second: [4, 14], outcome: "success" },
  { name: "TEST 2", first: [0, 2], second: [9, 12], outcome: "error" },
  { name: "TEST 3", first: [3, 6], second: [8, 14], outcome: "success" },
  { name: "TEST 4", first: [5, 8], second: [9, 16], outcome: "error" },
];

const getColor = (outcome) => {
  if (outcome === "success") return "blue";
  if (outcome === "error") return "red";
  return "gray";
};

const CustomBar = (props) => {
  const { x, y, width, height, payload } = props;

  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      fill={getColor(payload.outcome)}
      rx={10}
    />
  );
};

const TimelineChart = () => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <BarChart
        width={600}
        height={400}
        data={data}
        layout="vertical"
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Tooltip />

        <Bar dataKey="first" stackId="a" shape={<CustomBar />} />
        <Bar dataKey="second" stackId="a" shape={<CustomBar />} />
      </BarChart>
    </div>
  );
};

export default TimelineChart;