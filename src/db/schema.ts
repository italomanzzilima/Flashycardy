import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

// Deck table - each deck belongs to a Clerk user
export const decksTable = pgTable("decks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  description: varchar({ length: 500 }),
  userId: varchar({ length: 255 }).notNull(),
  createdAt: integer().notNull(),
  updatedAt: integer(),
});

// Card table - each card belongs to a deck
export const cardsTable = pgTable("cards", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  front: varchar({ length: 255 }).notNull(),
  back: varchar({ length: 255 }).notNull(),
  deckId: integer().notNull(),
});