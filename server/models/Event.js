const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    dateTime: { type: Date },
    venue: {
      name: { type: String },
      address: { type: String },
    },
    city: { type: String, default: "Sydney" },
    description: { type: String },
    category: [{ type: String }],
    imageUrl: { type: String },
    sourceWebsite: { type: String },
    originalUrl: { type: String, unique: true, index: true },
    lastScrapedAt: { type: Date },
    status: {
      type: String,
      enum: ["new", "updated", "inactive", "imported"],
      default: "new",
    },
    importedAt: { type: Date },
    importedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    importNotes: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
