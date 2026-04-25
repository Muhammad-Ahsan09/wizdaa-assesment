require("dotenv").config();
require("./jobs/batchSync.job");
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

connectDB();



app.listen(PORT, () => {
  console.log(`Time-Off Service running on port ${PORT}`);
});