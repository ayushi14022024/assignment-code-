import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function MyLineChart({ data }) {
  return (
    <LineChart width={300} height={200} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" />
    </LineChart>
  );
}