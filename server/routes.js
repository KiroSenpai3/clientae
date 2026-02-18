import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(httpServer, app) {
  // Public
  app.get(api.solutions.list.path, async (req, res) => {
    res.json(await storage.getSolutions());
  });

  app.get(api.projects.list.path, async (req, res) => {
    res.json(await storage.getProjects());
  });

  app.post(api.contact.submit.path, async (req, res) => {
    res.status(201).json(await storage.createContactSubmission(req.body));
  });

  // Admin Auth
  app.post(api.admin.login.path, async (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin123") {
      res.json({ success: true });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  // Admin Protected
  app.get(api.contact.list.path, async (req, res) => {
    res.json(await storage.getContactSubmissions());
  });

  app.post(api.solutions.create.path, async (req, res) => {
    res.status(201).json(await storage.createSolution(req.body));
  });

  app.patch(api.solutions.update.path, async (req, res) => {
    res.json(await storage.updateSolution(req.params.id, req.body));
  });

  app.delete(api.solutions.delete.path, async (req, res) => {
    await storage.deleteSolution(req.params.id);
    res.status(204).end();
  });

  app.post(api.projects.create.path, async (req, res) => {
    res.status(201).json(await storage.createProject(req.body));
  });

  app.patch(api.projects.update.path, async (req, res) => {
    res.json(await storage.updateProject(req.params.id, req.body));
  });

  app.delete(api.projects.delete.path, async (req, res) => {
    await storage.deleteProject(req.params.id);
    res.status(204).end();
  });

  app.get("/api/leadership", async (req, res) => {
    res.json(await storage.getLeaders());
  });

  app.post("/api/admin/leadership", async (req, res) => {
    res.status(201).json(await storage.createLeader(req.body));
  });

  app.patch("/api/admin/leadership/:id", async (req, res) => {
    res.json(await storage.updateLeader(req.params.id, req.body));
  });

  app.delete("/api/admin/leadership/:id", async (req, res) => {
    await storage.deleteLeader(req.params.id);
    res.status(204).end();
  });

  return httpServer;
}
