import { ScatterChart, Scatter, XAxis, YAxis, Tooltip } from "recharts";

export default function MyScatter({ data }) {
  return (
    <ScatterChart width={300} height={200}>
      <XAxis dataKey="x" />
      <YAxis dataKey="y" />
      <Tooltip />
      <Scatter data={data} />
    </ScatterChart>
  );
}