import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { sessions, type Session, type InsertSession } from "@shared/schema";

export interface IStorage {
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: number, updates: Partial<InsertSession>): Promise<Session | undefined>;
  getRecentSessions(): Promise<Session[]>;
}

export class DatabaseStorage implements IStorage {
  async createSession(session: InsertSession): Promise<Session> {
    const [newSession] = await db.insert(sessions).values(session).returning();
    return newSession;
  }

  async updateSession(id: number, updates: Partial<InsertSession>): Promise<Session | undefined> {
    const [updated] = await db
      .update(sessions)
      .set(updates)
      .where(eq(sessions.id, id))
      .returning();
    return updated;
  }

  async getRecentSessions(): Promise<Session[]> {
    return await db
      .select()
      .from(sessions)
      .orderBy(desc(sessions.startTime))
      .limit(10);
  }
}

export const storage = new DatabaseStorage();
