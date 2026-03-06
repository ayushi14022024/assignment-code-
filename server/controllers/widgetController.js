const Widget = require("../models/widget");
const mock = require("../services/mockDataService");

exports.createWidget = async (req, res) => {
  const widget = await Widget.create(req.body);
  res.json(widget);
};

exports.getWidgets = async (req, res) => {
  const widgets = await Widget.find();
  res.json(widgets);
};

exports.barData = (req, res) => res.json(mock.barData());
exports.lineData = (req, res) => res.json(mock.lineData());
exports.scatterData = (req, res) => res.json(mock.scatterData());
exports.treeData = (req, res) => res.json(mock.treeData());