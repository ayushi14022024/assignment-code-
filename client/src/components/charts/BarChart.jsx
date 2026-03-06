import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useEffect, useState } from "react";
import { fetchData } from "../../services/api";

export default function MyBarChart({ dataSource }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData(dataSource).then(setData);
  }, []);

  return (
    <BarChart width={300} height={200} data={data}>
      <XAxis dataKey="label" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
}