import {integer,pgTable,varchar,text,timestamp,jsonb} from "drizzle-orm/pg-core";

export const claimsTable = pgTable("claims", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userToken: varchar({ length: 255 }).notNull(),
  subject: varchar({ length: 255 }).notNull(),
  claim: text().notNull(),
  verdict: varchar().notNull(),
  sources: jsonb(),
  reasoning: text(),
  createdAt: timestamp().defaultNow(),
});

export default claimsTable