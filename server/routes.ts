import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertMoodSchema, insertDiagnosticSchema, insertJournalSchema, insertPostSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);

  // === API ROUTES ===

  // Moods
  app.get(api.moods.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    const moods = await storage.getMoods(userId);
    res.json(moods);
  });

  app.post(api.moods.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    try {
      const data = insertMoodSchema.parse({ ...req.body, userId });
      const mood = await storage.createMood(data);
      res.status(201).json(mood);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  // Diagnostics
  app.get(api.diagnostics.history.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    const results = await storage.getDiagnostics(userId);
    res.json(results);
  });

  app.post(api.diagnostics.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    try {
      const data = insertDiagnosticSchema.parse({ ...req.body, userId });
      const result = await storage.createDiagnostic(data);
      res.status(201).json(result);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  // Challenges
  app.get(api.challenges.list.path, async (req, res) => {
    const challenges = await storage.getChallenges();
    res.json(challenges);
  });

  app.post(api.challenges.complete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    const challengeId = parseInt(req.params.id);
    
    // Check if challenge exists
    const challenges = await storage.getChallenges();
    const challenge = challenges.find(c => c.id === challengeId);
    
    if (!challenge) return res.sendStatus(404);

    await storage.completeChallenge(userId, challengeId);
    res.json({ success: true, xpEarned: challenge.xpPoints });
  });

  // Journal
  app.get(api.journal.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    const entries = await storage.getJournal(userId);
    res.json(entries);
  });

  app.post(api.journal.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    try {
      const data = insertJournalSchema.parse({ ...req.body, userId });
      const entry = await storage.createJournal(data);
      res.status(201).json(entry);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  app.delete(api.journal.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    const id = parseInt(req.params.id);
    
    const entry = await storage.getJournalEntry(id);
    if (!entry) return res.sendStatus(404);
    if (entry.userId !== userId) return res.sendStatus(403);

    await storage.deleteJournal(id);
    res.sendStatus(204);
  });

  // Community
  app.get(api.community.list.path, async (req, res) => {
    const topic = req.query.topic as string | undefined;
    const posts = await storage.getPosts(topic);
    res.json(posts);
  });

  app.post(api.community.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const userId = (req.user as any).claims.sub;
    try {
      const data = insertPostSchema.parse({ ...req.body, userId });
      const post = await storage.createPost(data);
      res.status(201).json(post);
    } catch (e) {
      res.status(400).json(e);
    }
  });

  app.post(api.community.like.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const id = parseInt(req.params.id);
    const post = await storage.likePost(id);
    if (!post) return res.sendStatus(404);
    res.json(post);
  });

  // Therapists
  app.get(api.therapists.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const therapists = await storage.getTherapists(search);
    res.json(therapists);
  });

  // Seed Data
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingChallenges = await storage.getChallenges();
  if (existingChallenges.length === 0) {
    await storage.createChallenge({
      id: 1,
      title: "Gratitude Journaling",
      description: "Write down 3 things you are grateful for today.",
      xpPoints: 50,
      category: "mindfulness",
      durationMinutes: 5
    });
    await storage.createChallenge({
      id: 2,
      title: "Deep Breathing",
      description: "Take a 5-minute deep breathing break.",
      xpPoints: 30,
      category: "mindfulness",
      durationMinutes: 5
    });
    await storage.createChallenge({
      id: 3,
      title: "Digital Detox",
      description: "Put your phone away for 1 hour.",
      xpPoints: 100,
      category: "wellness",
      durationMinutes: 60
    });
  }

  const existingTherapists = await storage.getTherapists();
  if (existingTherapists.length === 0) {
    await storage.createTherapist({
      id: 1,
      name: "Dr. Sarah Chen",
      specialty: "Anxiety & Stress Management",
      location: "San Francisco, CA (Remote available)",
      priceRange: "$$",
      languages: ["English", "Mandarin"],
      contactInfo: "sarah.chen@example.com",
      isVerified: true
    });
    await storage.createTherapist({
      id: 2,
      name: "Michael Ross",
      specialty: "Teen Counseling & Family Therapy",
      location: "New York, NY",
      priceRange: "$$$",
      languages: ["English", "Spanish"],
      contactInfo: "michael.ross@example.com",
      isVerified: true
    });
  }
}
