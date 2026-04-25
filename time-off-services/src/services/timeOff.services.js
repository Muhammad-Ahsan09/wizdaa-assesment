const TimeOffRequest = require("../models/TimeOffRequests.js")
const EmployeeBalance = require("../models/EmployeeBalance.js")
const hcmClient = require("../integrations/hcm.clients.js");

exports.createTimeOffRequest = async (data) => {

  const {
    employeeId,
    locationId,
    startDate,
    endDate,
    daysRequested,
    idempotencyKey,
  } = data;

  const existing = await TimeOffRequest.findOne({ idempotencyKey });
  if (existing) return existing;

  const balance = await EmployeeBalance.findOne({ employeeId, locationId });
  if (!balance) throw new Error("Balance not found");

  if (balance.availableDays < daysRequested) {
    throw new Error("Insufficient balance");
  }

  const request = await TimeOffRequest.create({
    employeeId,
    locationId,
    startDate,
    endDate,
    daysRequested,
    idempotencyKey,
    status: "PENDING",
  });

  return request; // ✅ STOP HERE
};


// Approve request
exports.approveRequest = async (requestId) => {


  const request = await TimeOffRequest.findById(requestId);


  if (!request) throw new Error("Request not found");
  if (request.status !== "PENDING") {
    throw new Error("Only PENDING requests can be approved");
  }

  const balance = await EmployeeBalance.findOne({
    employeeId: request.employeeId,
    locationId: request.locationId,
  });

  if (!balance) throw new Error("Balance not found");

  if (balance.availableDays < request.daysRequested) {
    throw new Error("Insufficient balance at approval time");
  }

  try {
    await hcmClient.deductBalance(
      request.employeeId,
      request.locationId,
      request.daysRequested
    );

    balance.availableDays -= request.daysRequested;
    await balance.save();

    request.status = "APPROVED";
    request.hcmStatus = "SUCCESS";
    await request.save();

    return request;
  } catch (err) {
    console.log("RAW ERROR:", err);
    console.log("ERROR MESSAGE:", err.message);
    console.log("ERROR RESPONSE:", err.response?.data);
    request.status = "REJECTED";
    request.hcmStatus = "FAILED";
    await request.save();

    throw new Error("HCM failure during approval");
  }
};


exports.rejectRequest = async (requestId) => {
  const request = await TimeOffRequest.findById(requestId);

  if (!request) throw new Error("Request not found");

  if (request.status !== "PENDING") {
    throw new Error("Only PENDING requests can be rejected");
  }

  // ❌ NO BALANCE CHANGE (important design rule)

  request.status = "REJECTED";
  request.hcmStatus = "FAILED";

  await request.save();

  return request;
};