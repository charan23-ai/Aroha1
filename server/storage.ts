import { 
  users, type User, type InsertUser,
  moodEntries, type MoodEntry, type InsertMoodEntry,
  diagnosticResults, type DiagnosticResult, type InsertDiagnosticResult,
  challenges, type Challenge,
  userChallenges, type UserChallenge,
  journalEntries, type JournalEntry, type InsertJournalEntry,
  posts, type Post, type InsertPost,
  comments, type Comment, type InsertComment,
  therapists, type Therapist
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, like } from "drizzle-orm";

export interface IStorage {
  // User operations (kept for compatibility if needed, though AuthStorage handles it)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Moods
  createMood(entry: InsertMoodEntry): Promise<MoodEntry>;
  getMoods(userId: string): Promise<MoodEntry[]>;

  // Diagnostics
  createDiagnostic(result: InsertDiagnosticResult): Promise<DiagnosticResult>;
  getDiagnostics(userId: string): Promise<DiagnosticResult[]>;

  // Challenges
  getChallenges(): Promise<Challenge[]>;
  getUserChallenges(userId: string): Promise<UserChallenge[]>;
  completeChallenge(userId: string, challengeId: number): Promise<UserChallenge>;
  createChallenge(challenge: Challenge): Promise<Challenge>; // For seeding

  // Journal
  createJournal(entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournal(userId: string): Promise<JournalEntry[]>;
  deleteJournal(id: number): Promise<void>;
  getJournalEntry(id: number): Promise<JournalEntry | undefined>;

  // Community
  createPost(post: InsertPost): Promise<Post>;
  getPosts(topic?: string): Promise<Post[]>;
  likePost(id: number): Promise<Post | undefined>;
  getPost(id: number): Promise<Post | undefined>;

  // Therapists
  getTherapists(search?: string): Promise<Therapist[]>;
  createTherapist(therapist: Therapist): Promise<Therapist>; // For seeding
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Moods
  async createMood(entry: InsertMoodEntry): Promise<MoodEntry> {
    const [mood] = await db.insert(moodEntries).values(entry).returning();
    return mood;
  }

  async getMoods(userId: string): Promise<MoodEntry[]> {
    return await db.select().from(moodEntries)
      .where(eq(moodEntries.userId, userId))
      .orderBy(desc(moodEntries.createdAt));
  }

  // Diagnostics
  async createDiagnostic(result: InsertDiagnosticResult): Promise<DiagnosticResult> {
    const [diagnostic] = await db.insert(diagnosticResults).values(result).returning();
    return diagnostic;
  }

  async getDiagnostics(userId: string): Promise<DiagnosticResult[]> {
    return await db.select().from(diagnosticResults)
      .where(eq(diagnosticResults.userId, userId))
      .orderBy(desc(diagnosticResults.createdAt));
  }

  // Challenges
  async getChallenges(): Promise<Challenge[]> {
    return await db.select().from(challenges);
  }

  async getUserChallenges(userId: string): Promise<UserChallenge[]> {
    return await db.select().from(userChallenges).where(eq(userChallenges.userId, userId));
  }

  async completeChallenge(userId: string, challengeId: number): Promise<UserChallenge> {
    const [completion] = await db.insert(userChallenges).values({
      userId,
      challengeId
    }).returning();
    return completion;
  }

  async createChallenge(challenge: Challenge): Promise<Challenge> {
    const [newChallenge] = await db.insert(challenges).values(challenge).returning();
    return newChallenge;
  }

  // Journal
  async createJournal(entry: InsertJournalEntry): Promise<JournalEntry> {
    const [journal] = await db.insert(journalEntries).values(entry).returning();
    return journal;
  }

  async getJournal(userId: string): Promise<JournalEntry[]> {
    return await db.select().from(journalEntries)
      .where(eq(journalEntries.userId, userId))
      .orderBy(desc(journalEntries.createdAt));
  }

  async deleteJournal(id: number): Promise<void> {
    await db.delete(journalEntries).where(eq(journalEntries.id, id));
  }

  async getJournalEntry(id: number): Promise<JournalEntry | undefined> {
    const [entry] = await db.select().from(journalEntries).where(eq(journalEntries.id, id));
    return entry;
  }

  // Community
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async getPosts(topic?: string): Promise<Post[]> {
    if (topic) {
      return await db.select().from(posts)
        .where(eq(posts.topic, topic))
        .orderBy(desc(posts.createdAt));
    }
    return await db.select().from(posts).orderBy(desc(posts.createdAt));
  }

  async likePost(id: number): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    if (!post) return undefined;
    
    const [updatedPost] = await db.update(posts)
      .set({ likes: (post.likes || 0) + 1 })
      .where(eq(posts.id, id))
      .returning();
    return updatedPost;
  }

  async getPost(id: number): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  // Therapists
  async getTherapists(search?: string): Promise<Therapist[]> {
    if (search) {
      return await db.select().from(therapists)
        .where(like(therapists.name, `%${search}%`));
    }
    return await db.select().from(therapists);
  }

  async createTherapist(therapist: Therapist): Promise<Therapist> {
    const [newTherapist] = await db.insert(therapists).values(therapist).returning();
    return newTherapist;
  }
}

export const storage = new DatabaseStorage();
