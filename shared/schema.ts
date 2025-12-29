import { pgTable, text, serial, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  duration: integer("duration").notNull(), // Target duration in minutes
  startTime: timestamp("start_time").defaultNow(),
  completedAt: timestamp("completed_at"),
  status: text("status", { enum: ["completed", "abandoned", "running"] }).notNull().default("running"),
  musicConnected: boolean("music_connected").default(false),
});

export const insertSessionSchema = createInsertSchema(sessions).omit({ 
  id: true, 
  startTime: true, 
  completedAt: true 
});

export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;

// API Types
export type CreateSessionRequest = InsertSession;
export type UpdateSessionRequest = Partial<InsertSession>;
