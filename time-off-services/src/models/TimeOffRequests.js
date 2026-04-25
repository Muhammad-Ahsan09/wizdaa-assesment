const mongoose = require("mongoose");

const timeOffRequestSchema = new mongoose.Schema(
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

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value >= this.startDate;
        },
        message: "End date must be after or equal to start date",
      },
    },

    daysRequested: {
      type: Number,
      required: true,
      min: 0.5, // supports half-days if needed
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING",
      index: true,
    },

    idempotencyKey: {
      type: String,
      required: true,
      unique: true, // 🔥 CRITICAL for distributed safety
      index: true,
    },

    reservedDays: {
        type: Number,
        default: 0,
      },
      
      hcmStatus: {
        type: String,
        enum: ["PENDING", "SUCCESS", "FAILED"],
        default: "PENDING",
      },
  },
  
  {
    timestamps: true, // replaces createdAt with createdAt + updatedAt
    versionKey: "version", // helps with concurrency control
  }
);

// Compound index for efficient queries
timeOffRequestSchema.index({ employeeId: 1, locationId: 1, status: 1 });

module.exports = mongoose.model("TimeOffRequest", timeOffRequestSchema);