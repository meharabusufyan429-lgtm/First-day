import React, { useState, useMemo, createContext, useContext } from "react";
import {
  RadialBarChart,
  RadialBar,
  Legend,
  Sector,
} from "recharts";

// Sample data (no mock generator)
const data = [
  { name: "A", value: 40 },
  { name: "B", value: 70 },
  { name: "C", value: 55 },
  { name: "D", value: 90 },
  { name: "E", value: 30 },
  { name: "F", value: 60 },
];

const colors = ["#8884d8", "#83a6ed", "#8dd1e1", "#82ca9d", "#a4de6c", "#ffc658"];

// Context for selection
const SelectedContext = createContext();

const CustomShape = (props) => {
  const { selected, setSelected } = useContext(SelectedContext);
  const isActive = selected === props.payload.name || selected == null;

  return (
    <Sector
      {...props}
      fill={colors[props.index % colors.length]}
      opacity={isActive ? 1 : 0.3}
      onClick={() => setSelected(props.payload.name)}
    />
  );
};

export default function SimpleRadialChart() {
  const [selected, setSelected] = useState(null);

  const value = useMemo(
    () => ({
      selected,
      setSelected: (val) =>
        setSelected((prev) => (prev === val ? null : val)),
    }),
    [selected]
  );

  return (
    <SelectedContext.Provider value={value}>
      <div style={{ width: "100%", maxWidth: 500, margin: "auto" }}>
        <RadialBarChart
          width={500}
          height={350}
          innerRadius="20%"
          outerRadius="90%"
          data={data}
        >
          <RadialBar
            dataKey="value"
            background
            shape={CustomShape}
          />

          <Legend />
        </RadialBarChart>
      </div>
    </SelectedContext.Provider>
  );
}