import { Treemap } from "recharts";

export default function TreeMapChart({ data }) {
  return (
    <Treemap width={300} height={200} data={data} dataKey="size" />
  );
}