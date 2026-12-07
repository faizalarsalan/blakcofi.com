import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  source: text("source").notNull(), // "free-teardown" | "human-chat"
  email: text("email").notNull(),
  websiteUrl: text("website_url").notNull().default(""),
  market: text("market").notNull().default("global"), // "global" | "india"
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("new"), // "new" | "in_review" | "teardown_sent" | "won" | "archived"
  internalNotes: text("internal_notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  brandLabel: text("brand_label").notNull(),
  category: text("category").notNull(),
  market: text("market").notNull().default("Global"), // "India" | "Global"
  headline: text("headline").notNull(),
  scope: text("scope").notNull(),
  summary: text("summary").notNull(),
  metricHighlight: text("metric_highlight").notNull().default(""),
  coverImageUrl: text("cover_image_url").notNull().default(""),
  beforeImageUrl: text("before_image_url").notNull().default(""),
  afterImageUrl: text("after_image_url").notNull().default(""),
  published: boolean("published").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const siteCreatives = pgTable("site_creatives", {
  key: text("key").primaryKey(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type LeadRow = typeof leads.$inferSelect;
export type CaseStudyRow = typeof caseStudies.$inferSelect;
