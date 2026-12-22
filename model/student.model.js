


import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },

  lastName: {
    type: String,
    require: true,
    trim: true,
  },

  email: {
    type: String,
    require: true,
    unique: true,
  },

  grId: {
    type: Number,
    unique: true,
  },
  course: {
    type: String,
    require: true,
    enum: ["fullstack", "video Editing", "ui/ux"],
  },

  isActive: {
    type: String,
    enum: ["active", "suspended ", "hold", "terminate"],
    default: "active",
  },

  phoneNumber: {
    type: String,
    match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit mobile number"],
    require: true,
    unique: true,
  },

  isVerified: {
    type: Boolean,
    default: false,
  },
});

const studentModel = mongoose.model("student", studentSchema);

export default studentModel;