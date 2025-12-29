import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.sessions.create.path, async (req, res) => {
    try {
      const input = api.sessions.create.input.parse(req.body);
      const session = await storage.createSession(input);
      res.status(201).json(session);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.patch(api.sessions.update.path, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const input = api.sessions.update.input.parse(req.body);
      const session = await storage.updateSession(id, input);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      
      res.json(session);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.get(api.sessions.list.path, async (req, res) => {
    const recent = await storage.getRecentSessions();
    res.json(recent);
  });

  // Seed data
  const existing = await storage.getRecentSessions();
  if (existing.length === 0) {
    await storage.createSession({ duration: 25, status: "completed" });
    await storage.createSession({ duration: 45, status: "abandoned" });
  }

  return httpServer;
}
