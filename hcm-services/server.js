const express = require("express");
const app = express();

app.use(express.json());

const PORT = 4000;

let balances = [
  {
    employeeId: "emp1",
    locationId: "loc1", 
    availableDays: 10
  }, 
  {
    employeeId: "emp2",
    locationId: "loc2", 
    availableDays: 9
  }
]

// 🔹 Helper
const getKey = (employeeId, locationId) =>
  `${employeeId}_${locationId}`;

// =======================================================
// 🟢 1. GET BALANCE (Real-time check)
// =======================================================
app.get("/balance", (req, res) => {
  const { employeeId, locationId } = req.query;

  if (!employeeId || !locationId) {
    return res.status(400).json({
      error: "employeeId and locationId are required",
    });
  }

  const record = balances.find(
    (b) => b.employeeId === employeeId && b.locationId === locationId
  );

  return res.json({
    employeeId,
    locationId,
    balance: record?.availableDays ?? 0,
  });
});

// =======================================================
// 🔴 2. DEDUCT BALANCE (Core operation)
// =======================================================
app.post("/deduct", (req, res) => {
  const { employeeId, locationId, days } = req.body;

  if (!employeeId || !locationId || !days) {
    return res.status(400).json({
      error: "employeeId, locationId, and days are required",
    });
  }

  const record = balances.find(
    (b) => b.employeeId === employeeId && b.locationId === locationId
  );

  const daysToDeduct = Number(days);

  if (!record) {
    const newRecord = {
      employeeId,
      locationId,
      availableDays: 10 - daysToDeduct,
    };

    balances.push(newRecord);

    return res.json({
      success: true,
      remaining: newRecord.availableDays,
    });
  }

  if (Math.random() < 0.2) {
    return res.status(500).json({
      error: "Random HCM failure",
    });
  }

  if (record.availableDays < daysToDeduct) {
    return res.status(400).json({
      error: "Insufficient balance",
    });
  }

  record.availableDays -= daysToDeduct;

  return res.json({
    success: true,
    remaining: record.availableDays,
  });
});

// =======================================================
// 🔵 3. ADD BALANCE (External updates like anniversary)
// =======================================================
app.post("/add", (req, res) => {
  const { employeeId, locationId, days } = req.body;

  if (!employeeId || !locationId || !days) {
    return res.status(400).json({
      error: "employeeId, locationId, and days are required",
    });
  }

  const record = balances.find(
    (b) => b.employeeId === employeeId && b.locationId === locationId
  );

  const daysToAdd = Number(days);

  if (!record) {
    const newRecord = {
      employeeId,
      locationId,
      availableDays: daysToAdd,
    };

    balances.push(newRecord);

    return res.json({
      success: true,
      newBalance: newRecord.availableDays,
    });
  }

  record.availableDays += daysToAdd;

  return res.json({
    success: true,
    newBalance: record.availableDays,
  });
});

// =======================================================
// 🟡 4. BATCH FETCH (Full corpus sync)
// =======================================================
app.get("/balances", (req, res) => {
  res.json({
    success: true,
    data: balances,
  });
});

// =======================================================
// 🧪 5. RESET DATA (for testing)
// =======================================================
app.post("/reset", (req, res) => {
  balances = [
    {
      employeeId: "emp1",
      locationId: "loc1",
      availableDays: 10,
    },
    {
      employeeId: "emp2",
      locationId: "loc2",
      availableDays: 5,
    },
  ];

  res.json({
    success: true,
    message: "Balances reset",
  });
});

// =======================================================
// ❤️ 6. HEALTH CHECK
// =======================================================
app.get("/health", (req, res) => {
  res.json({ status: "HCM service running" });
});

// =======================================================
// 🚀 START SERVER
// =======================================================
app.listen(PORT, () => {
  console.log(`🚀 HCM Service running on port ${PORT}`);
});