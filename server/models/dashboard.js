const mongoose = require("mongoose");

const DashboardSchema = new mongoose.Schema({
  name: String,
  widgets: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Widget"
    }
  ]
});

module.exports = mongoose.model("Dashboard", DashboardSchema);