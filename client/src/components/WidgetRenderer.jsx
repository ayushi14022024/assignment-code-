import widgetRegistry from "../registry/widgetRegistry";

export default function WidgetRenderer({ widget }) {
  const Chart = widgetRegistry[widget.type];
  if (!Chart) return <div>No Chart</div>;

  return <Chart dataSource={widget.dataSource} />;
}