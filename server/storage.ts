import mongoose from "mongoose";
import { Contact, Solution, Project, Leader } from "./models";

export class DatabaseStorage {
  // ... existing constructor and connect ...
  constructor() {
    this.connect();
  }

  async connect() {
    if (!process.env.MONGODB_URI) {
      console.error("MONGODB_URI is not set in secrets");
      return;
    }
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("Connected to MongoDB Atlas successfully");
    } catch (err) {
      console.error("MongoDB connection error:", err.message);
    }
  }

  // Contact CRUD
  async createContactSubmission(submission) {
    const contact = new Contact(submission);
    return await contact.save();
  }

  async getContactSubmissions() {
    return await Contact.find().sort({ createdAt: -1 });
  }

  // Solutions CRUD
  async getSolutions() {
    return await Solution.find().sort({ createdAt: -1 });
  }

  async createSolution(data) {
    const solution = new Solution(data);
    return await solution.save();
  }

  async updateSolution(id, data) {
    return await Solution.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteSolution(id) {
    return await Solution.findByIdAndDelete(id);
  }

  // Projects CRUD
  async getProjects() {
    return await Project.find().sort({ createdAt: -1 });
  }

  async createProject(data) {
    const project = new Project(data);
    return await project.save();
  }

  async updateProject(id, data) {
    return await Project.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteProject(id) {
    return await Project.findByIdAndDelete(id);
  }

  // Leadership CRUD
  async getLeaders() {
    return await Leader.find().sort({ createdAt: -1 });
  }

  async createLeader(data) {
    const leader = new Leader(data);
    return await leader.save();
  }

  async updateLeader(id, data) {
    return await Leader.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteLeader(id) {
    return await Leader.findByIdAndDelete(id);
  }
}

export const storage = new DatabaseStorage();
