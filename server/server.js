const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const widgetRoutes = require("./routes/widgetRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/widgets", widgetRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});