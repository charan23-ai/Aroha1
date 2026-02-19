import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";
// Import auth models to export them
import { users } from "./models/auth";
export * from "./models/auth";

// === MOOD TRACKING ===
export const moodEntries = pgTable("mood_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // Foreign key to auth.users
  moodScore: integer("mood_score").notNull(), // 1-5 scale
  emotions: text("emotions").array(), // ["happy", "anxious", etc.]
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMoodSchema = createInsertSchema(moodEntries).omit({ 
  id: true, 
  createdAt: true,
  userId: true 
});

// === DIAGNOSTIC QUIZ ===
export const diagnosticResults = pgTable("diagnostic_results", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  stressLevel: integer("stress_level").notNull(), // 0-100
  anxietyIndex: integer("anxiety_index").notNull(), // 0-100
  moodStability: integer("mood_stability").notNull(), // 0-100
  insights: text("insights").array(), // ["High stress", "Good stability"]
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDiagnosticSchema = createInsertSchema(diagnosticResults).omit({
  id: true,
  createdAt: true,
  userId: true
});

// === GOALS ===
export const goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  title: text("title").notNull(), // "Reduce stress", "Improve focus"
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
  createdAt: true,
  userId: true
});

// === GAMIFIED CBT CHALLENGES ===
export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  xpPoints: integer("xp_points").notNull(),
  category: text("category").notNull(), // "mindfulness", "gratitude", "social"
  durationMinutes: integer("duration_minutes").default(5),
});

export const userChallenges = pgTable("user_challenges", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  challengeId: integer("challenge_id").notNull(),
  completedAt: timestamp("completed_at").defaultNow(),
});

// === SAFE SPACE VAULT (JOURNAL) ===
export const journalEntries = pgTable("journal_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  title: text("title"),
  content: text("content").notNull(),
  type: text("type").default("text"), // text, poetry, art (metadata)
  isPrivate: boolean("is_private").default(true),
  moodTag: text("mood_tag"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertJournalSchema = createInsertSchema(journalEntries).omit({
  id: true,
  createdAt: true,
  userId: true
});

// === PEER COMMUNITY ===
export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(), // Author (can be displayed as Anonymous)
  isAnonymous: boolean("is_anonymous").default(true),
  topic: text("topic").notNull(), // "Anxiety", "School", "Relationships"
  title: text("title").notNull(),
  content: text("content").notNull(),
  likes: integer("likes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
  userId: true,
  likes: true
});

export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").notNull(),
  userId: varchar("user_id").notNull(),
  content: text("content").notNull(),
  isAnonymous: boolean("is_anonymous").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCommentSchema = createInsertSchema(comments).omit({
  id: true,
  createdAt: true,
  userId: true
});

// === THERAPISTS ===
export const therapists = pgTable("therapists", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  specialty: text("specialty").notNull(),
  location: text("location").notNull(),
  priceRange: text("price_range"), // "$$", "$$$"
  languages: text("languages").array(),
  imageUrl: text("image_url"),
  contactInfo: text("contact_info"),
  isVerified: boolean("is_verified").default(true),
});

// === TYPES ===
export type MoodEntry = typeof moodEntries.$inferSelect;
export type InsertMoodEntry = z.infer<typeof insertMoodSchema>;

export type DiagnosticResult = typeof diagnosticResults.$inferSelect;
export type InsertDiagnosticResult = z.infer<typeof insertDiagnosticSchema>;

export type Challenge = typeof challenges.$inferSelect;
export type UserChallenge = typeof userChallenges.$inferSelect;

export type JournalEntry = typeof journalEntries.$inferSelect;
export type InsertJournalEntry = z.infer<typeof insertJournalSchema>;

export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;

export type Comment = typeof comments.$inferSelect;
export type InsertComment = z.infer<typeof insertCommentSchema>;

export type Therapist = typeof therapists.$inferSelect;
