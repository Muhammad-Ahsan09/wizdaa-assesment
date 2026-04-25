const mongoose = require("mongoose");

const employeeBalanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    locationId: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    availableDays: {
      type: Number,
      required: true,
      min: 0, // prevents negative balances
    },
    lastSyncedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one balance per employee per location
employeeBalanceSchema.index({ employeeId: 1, locationId: 1 }, { unique: true });

module.exports = mongoose.model("EmployeeBalance", employeeBalanceSchema);