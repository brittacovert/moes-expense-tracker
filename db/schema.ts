import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const appState = sqliteTable("app_state", {
  id: integer("id").primaryKey(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").notNull(),
});
