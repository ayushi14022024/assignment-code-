const Dashboard = require("../models/dashboard");
const Widget = require("../models/widget");

exports.createDashboard = async (req, res) => {
  const widgets = await Widget.find();
  const dashboard = await Dashboard.create({
    name: "Main Dashboard",
    widgets: widgets.map((w) => w._id)
  });

  res.json(dashboard);
};

exports.getDashboard = async (req, res) => {
  const dashboard = await Dashboard.findOne().populate("widgets");
  res.json(dashboard);
};