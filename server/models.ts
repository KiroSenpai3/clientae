import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const solutionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String }, // Lucide icon name
  createdAt: { type: Date, default: Date.now },
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  projectType: { type: String, required: true },
  location: { type: String, required: true },
  client: { type: String, required: true },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const leaderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  bio: { type: String, required: true },
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const Contact = mongoose.model("Contact", contactSchema);
export const Solution = mongoose.model("Solution", solutionSchema);
export const Project = mongoose.model("Project", projectSchema);
export const Leader = mongoose.model("Leader", leaderSchema);
