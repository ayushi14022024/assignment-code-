import { create } from "zustand";
import axios from "axios";

const useDashboardStore = create((set) => ({
  widgets: [],

  loadDashboard: async () => {
    const res = await axios.get("http://localhost:5000/api/widgets");
    set({ widgets: res.data.widgets });
  }
}));

export default useDashboardStore;