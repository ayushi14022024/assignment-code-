import GridLayout from "react-grid-layout";
import { useEffect } from "react";
import useDashboardStore from "../store/dashboardStore";
import WidgetRenderer from "./WidgetRenderer";

export default function DashboardLayout() {
  const { widgets, loadDashboard } = useDashboardStore();

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <GridLayout cols={12} rowHeight={30} width={1200}>
      {widgets.map((widget) => (
        <div key={widget._id} data-grid={widget.layout}>
          <WidgetRenderer widget={widget} />
        </div>
      ))}
    </GridLayout>
  );
}