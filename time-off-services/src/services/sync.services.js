const EmployeeBalance = require("../models/EmployeeBalance.js");
const hcmClient = require("../integrations/hcm.clients.js");

exports.syncBalances = async () => {
  try {
    const hcmBalances = await hcmClient.getAllBalances();

    for (const hcmBalance of hcmBalances) {
      const { employeeId, locationId, availableDays } = hcmBalance;

      const local = await EmployeeBalance.findOne({
        employeeId,
        locationId,
      });

      console.log("Sync here")

      if (!local) {
        // Create if missing
        await EmployeeBalance.create({
          employeeId,
          locationId,
          availableDays,
        });
      } else if (local.availableDays !== availableDays) {
        console.log("Mismatch detected → correcting");

        local.availableDays = availableDays;
        local.lastSyncedAt = new Date();
        await local.save();
      }
    }

    console.log("Sync completed");
  } catch (err) {
    console.error("Sync failed:", err);
  }
};