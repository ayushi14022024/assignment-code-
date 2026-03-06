const mongoose = require("mongoose");

const WidgetSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true
  },
  dataSource: String,
  layout: {
    x: Number,
    y: Number,
    w: Number,
    h: Number
  }
});

module.exports = mongoose.model("Widget", WidgetSchema);