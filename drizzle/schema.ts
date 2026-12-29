import { pgTable, check, integer, varchar } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const cards = pgTable("cards", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "cards_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	front: varchar({ length: 255 }).notNull(),
	back: varchar({ length: 255 }).notNull(),
	deckId: integer().notNull(),
}, (table) => [
	check("cards_id_not_null", sql`NOT NULL id`),
	check("cards_front_not_null", sql`NOT NULL front`),
	check("cards_back_not_null", sql`NOT NULL back`),
	check("cards_deckId_not_null", sql`NOT NULL "deckId"`),
]);

export const decks = pgTable("decks", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "decks_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	title: varchar({ length: 255 }).notNull(),
	description: varchar({ length: 500 }),
	userId: varchar({ length: 255 }).notNull(),
	createdAt: integer().notNull(),
	updatedAt: integer(),
}, (table) => [
	check("decks_id_not_null", sql`NOT NULL id`),
	check("decks_title_not_null", sql`NOT NULL title`),
	check("decks_userId_not_null", sql`NOT NULL "userId"`),
	check("decks_createdAt_not_null", sql`NOT NULL "createdAt"`),
]);
