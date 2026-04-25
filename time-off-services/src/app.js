const express = require("express");
const timeOffRoutes = require("./routes/timeOff.routes");

const app = express();

app.use(express.json());

app.use("/api/timeoff", timeOffRoutes);

module.exports = app;