const syncService = require("../services/sync.services.js");

setInterval(async () => {
  console.log("Running batch sync...");
  await syncService.syncBalances();
}, 60000); // every 60 sec