const express = require("express");
const app = express();

app.use(express.json());

// In-memory DB (simulating HCM)
let balances = {
  "emp1_loc1": 10,
};

// Helper
const getKey = (employeeId, locationId) => `${employeeId}_${locationId}`;

// GET balance
app.get("/balance", (req, res) => {
  const { employeeId, locationId } = req.query;
  const key = getKey(employeeId, locationId);

  return res.json({
    employeeId,
    locationId,
    availableDays: balances[key] || 0,
  });
});

// Deduct balance
app.post("/deduct", (req, res) => {
  const { employeeId, locationId, days } = req.body;


  // 🔥 simulate random failure (ONLY for testing)
  if (Math.random() < 0.2) {
    return res.status(500).json({ error: "Random HCM failure" });
  }

  const key = getKey(employeeId, locationId);

  if ((balances[key] || 0) < days) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  balances[key] -= days;

  return res.json({ success: true });
});

// Batch endpoint
app.get("/batch-balances", (req, res) => {
  const result = Object.entries(balances).map(([key, value]) => {
    const [employeeId, locationId] = key.split("_");
    return { employeeId, locationId, availableDays: value };
  });

  return res.json(result);
});

// 🔥 Simulate random bonus (independent HCM update)
setInterval(() => {
  const key = "emp1_loc1";
  balances[key] += 1;
  console.log("HCM bonus added. New balance:", balances[key]);
}, 30000); // every 30 sec

app.listen(4000, () => {
  console.log("Mock HCM running on port 4000");
});