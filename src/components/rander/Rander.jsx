import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

// Sample data
const data = [
  { subject: "Math", A: 120, fullMark: 150 },
  { subject: "Chinese", A: 98, fullMark: 150 },
  { subject: "English", A: 86, fullMark: 150 },
  { subject: "Geography", A: 99, fullMark: 150 },
  { subject: "Physics", A: 85, fullMark: 150 },
  { subject: "History", A: 65, fullMark: 150 },
];

const SimpleRadarChart = () => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis />

          <Radar
            name="Student A"
            dataKey="A"
            stroke="#8884d8"
            fill="#8884d8"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SimpleRadarChart;