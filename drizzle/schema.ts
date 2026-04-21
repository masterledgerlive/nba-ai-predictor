import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * NBA Games table - stores upcoming and historical NBA games
 */
export const nbaGames = mysqlTable("nba_games", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull().unique(),
  gameDate: timestamp("gameDate").notNull(),
  season: varchar("season", { length: 10 }).notNull(), // e.g., "2025-26"
  homeTeamId: int("homeTeamId").notNull(),
  homeTeam: varchar("homeTeam", { length: 10 }).notNull(), // e.g., "LAL"
  awayTeamId: int("awayTeamId").notNull(),
  awayTeam: varchar("awayTeam", { length: 10 }).notNull(), // e.g., "BOS"
  homeScore: int("homeScore"),
  awayScore: int("awayScore"),
  homeWin: boolean("homeWin"), // null if game not played
  status: mysqlEnum("status", ["upcoming", "live", "completed"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NbaGame = typeof nbaGames.$inferSelect;
export type InsertNbaGame = typeof nbaGames.$inferInsert;

/**
 * NBA Team Stats - rolling averages and advanced stats per team per game
 */
export const nbaTeamStats = mysqlTable("nba_team_stats", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  teamId: int("teamId").notNull(),
  team: varchar("team", { length: 10 }).notNull(),
  isHome: boolean("isHome").notNull(),
  // Basic stats
  pts: decimal("pts", { precision: 5, scale: 2 }),
  fgm: decimal("fgm", { precision: 5, scale: 2 }),
  fga: decimal("fga", { precision: 5, scale: 2 }),
  fgPct: decimal("fgPct", { precision: 5, scale: 3 }),
  fg3m: decimal("fg3m", { precision: 5, scale: 2 }),
  fg3a: decimal("fg3a", { precision: 5, scale: 2 }),
  fg3Pct: decimal("fg3Pct", { precision: 5, scale: 3 }),
  ftm: decimal("ftm", { precision: 5, scale: 2 }),
  fta: decimal("fta", { precision: 5, scale: 2 }),
  ftPct: decimal("ftPct", { precision: 5, scale: 3 }),
  oreb: decimal("oreb", { precision: 5, scale: 2 }),
  dreb: decimal("dreb", { precision: 5, scale: 2 }),
  reb: decimal("reb", { precision: 5, scale: 2 }),
  ast: decimal("ast", { precision: 5, scale: 2 }),
  stl: decimal("stl", { precision: 5, scale: 2 }),
  blk: decimal("blk", { precision: 5, scale: 2 }),
  tov: decimal("tov", { precision: 5, scale: 2 }),
  pf: decimal("pf", { precision: 5, scale: 2 }),
  // Rolling averages (10-game window)
  ptsRolling: decimal("ptsRolling", { precision: 5, scale: 2 }),
  fgPctRolling: decimal("fgPctRolling", { precision: 5, scale: 3 }),
  fg3PctRolling: decimal("fg3PctRolling", { precision: 5, scale: 3 }),
  ftPctRolling: decimal("ftPctRolling", { precision: 5, scale: 3 }),
  rebRolling: decimal("rebRolling", { precision: 5, scale: 2 }),
  astRolling: decimal("astRolling", { precision: 5, scale: 2 }),
  tovRolling: decimal("tovRolling", { precision: 5, scale: 2 }),
  // Four Factors
  efg: decimal("efg", { precision: 5, scale: 3 }), // Effective FG%
  tovRate: decimal("tovRate", { precision: 5, scale: 3 }), // TOV%
  orebRate: decimal("orebRate", { precision: 5, scale: 3 }), // OREB%
  ftRate: decimal("ftRate", { precision: 5, scale: 3 }), // FT Rate
  // ELO and fatigue
  eloRating: decimal("eloRating", { precision: 7, scale: 2 }),
  backToBack: boolean("backToBack").default(false),
  daysRest: int("daysRest"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NbaTeamStats = typeof nbaTeamStats.$inferSelect;
export type InsertNbaTeamStats = typeof nbaTeamStats.$inferInsert;

/**
 * Sportsbook Lines - DraftKings/FanDuel spreads and moneylines
 */
export const sportsbookLines = mysqlTable("sportsbook_lines", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  source: mysqlEnum("source", ["draftkings", "fanduel"]).notNull(),
  homeSpread: decimal("homeSpread", { precision: 5, scale: 2 }),
  awaySpread: decimal("awaySpread", { precision: 5, scale: 2 }),
  homeMoneyline: int("homeMoneyline"),
  awayMoneyline: int("awayMoneyline"),
  overUnder: decimal("overUnder", { precision: 5, scale: 1 }),
  // Implied win probability from moneyline
  homeWinProb: decimal("homeWinProb", { precision: 5, scale: 4 }),
  awayWinProb: decimal("awayWinProb", { precision: 5, scale: 4 }),
  fetchedAt: timestamp("fetchedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SportsbookLine = typeof sportsbookLines.$inferSelect;
export type InsertSportsbookLine = typeof sportsbookLines.$inferInsert;

/**
 * Polymarket Prices - crowd-sourced prediction market probabilities
 */
export const polymarketPrices = mysqlTable("polymarket_prices", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  marketId: varchar("marketId", { length: 128 }).notNull(),
  homeTeam: varchar("homeTeam", { length: 10 }).notNull(),
  awayTeam: varchar("awayTeam", { length: 10 }).notNull(),
  homeWinProb: decimal("homeWinProb", { precision: 5, scale: 4 }).notNull(),
  awayWinProb: decimal("awayWinProb", { precision: 5, scale: 4 }).notNull(),
  liquidity: decimal("liquidity", { precision: 15, scale: 2 }),
  volume24h: decimal("volume24h", { precision: 15, scale: 2 }),
  fetchedAt: timestamp("fetchedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PolymarketPrice = typeof polymarketPrices.$inferSelect;
export type InsertPolymarketPrice = typeof polymarketPrices.$inferInsert;

/**
 * ML Model Predictions - XGBoost/ensemble model outputs
 */
export const mlPredictions = mysqlTable("ml_predictions", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  modelVersion: varchar("modelVersion", { length: 64 }).notNull(),
  homeTeam: varchar("homeTeam", { length: 10 }).notNull(),
  awayTeam: varchar("awayTeam", { length: 10 }).notNull(),
  homeWinProb: decimal("homeWinProb", { precision: 5, scale: 4 }).notNull(),
  awayWinProb: decimal("awayWinProb", { precision: 5, scale: 4 }).notNull(),
  confidence: decimal("confidence", { precision: 5, scale: 4 }).notNull(),
  modelType: mysqlEnum("modelType", ["xgboost", "logistic", "random_forest", "ensemble"]).notNull(),
  featureImportance: json("featureImportance"), // JSON array of {feature, importance}
  predictedAt: timestamp("predictedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MlPrediction = typeof mlPredictions.$inferSelect;
export type InsertMlPrediction = typeof mlPredictions.$inferInsert;

/**
 * LLM Interpretations - Claude-generated natural language explanations
 */
export const llmInterpretations = mysqlTable("llm_interpretations", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  homeTeam: varchar("homeTeam", { length: 10 }).notNull(),
  awayTeam: varchar("awayTeam", { length: 10 }).notNull(),
  predictionSummary: text("predictionSummary").notNull(),
  divergenceAnalysis: text("divergenceAnalysis"),
  keyFactors: json("keyFactors"), // JSON array of key factors
  confidenceExplanation: text("confidenceExplanation"),
  generatedAt: timestamp("generatedAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LlmInterpretation = typeof llmInterpretations.$inferSelect;
export type InsertLlmInterpretation = typeof llmInterpretations.$inferInsert;

/**
 * Divergence Alerts - flagged games with significant probability divergence
 */
export const divergenceAlerts = mysqlTable("divergence_alerts", {
  id: int("id").autoincrement().primaryKey(),
  gameId: varchar("gameId", { length: 64 }).notNull(),
  homeTeam: varchar("homeTeam", { length: 10 }).notNull(),
  awayTeam: varchar("awayTeam", { length: 10 }).notNull(),
  gameDate: timestamp("gameDate").notNull(),
  sportsbookProb: decimal("sportsbookProb", { precision: 5, scale: 4 }).notNull(),
  polymarketProb: decimal("polymarketProb", { precision: 5, scale: 4 }).notNull(),
  mlProb: decimal("mlProb", { precision: 5, scale: 4 }).notNull(),
  divergenceType: mysqlEnum("divergenceType", [
    "sportsbook_vs_polymarket",
    "sportsbook_vs_ml",
    "polymarket_vs_ml",
    "all_three",
  ]).notNull(),
  divergenceScore: decimal("divergenceScore", { precision: 5, scale: 4 }).notNull(),
  potentialEdge: text("potentialEdge"),
  alertSent: boolean("alertSent").default(false),
  alertSentAt: timestamp("alertSentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type DivergenceAlert = typeof divergenceAlerts.$inferSelect;
export type InsertDivergenceAlert = typeof divergenceAlerts.$inferInsert;

/**
 * Backtesting Results - walk-forward validation metrics
 */
export const backtestResults = mysqlTable("backtest_results", {
  id: int("id").autoincrement().primaryKey(),
  backtestRunId: varchar("backtestRunId", { length: 64 }).notNull().unique(),
  modelVersion: varchar("modelVersion", { length: 64 }).notNull(),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate").notNull(),
  totalGames: int("totalGames").notNull(),
  correctPredictions: int("correctPredictions").notNull(),
  accuracy: decimal("accuracy", { precision: 5, scale: 4 }).notNull(),
  precision: decimal("precision", { precision: 5, scale: 4 }),
  recall: decimal("recall", { precision: 5, scale: 4 }),
  f1Score: decimal("f1Score", { precision: 5, scale: 4 }),
  rocAuc: decimal("rocAuc", { precision: 5, scale: 4 }),
  confusionMatrix: json("confusionMatrix"), // {tp, tn, fp, fn}
  calibrationData: json("calibrationData"), // Array of {probBin, accuracy}
  modelComparison: json("modelComparison"), // Array of {modelType, accuracy}
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type BacktestResult = typeof backtestResults.$inferSelect;
export type InsertBacktestResult = typeof backtestResults.$inferInsert;

/**
 * Pipeline Runs - automated daily pipeline execution history
 */
export const pipelineRuns = mysqlTable("pipeline_runs", {
  id: int("id").autoincrement().primaryKey(),
  runId: varchar("runId", { length: 64 }).notNull().unique(),
  runDate: timestamp("runDate").notNull(),
  status: mysqlEnum("status", ["pending", "running", "success", "failed"]).notNull(),
  gamesProcessed: int("gamesProcessed"),
  predictionsGenerated: int("predictionsGenerated"),
  divergencesDetected: int("divergencesDetected"),
  alertsSent: int("alertsSent"),
  errorMessage: text("errorMessage"),
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PipelineRun = typeof pipelineRuns.$inferSelect;
export type InsertPipelineRun = typeof pipelineRuns.$inferInsert;

/**
 * Prediction Accuracy Tracking - daily accuracy metrics over time
 */
export const predictionAccuracy = mysqlTable("prediction_accuracy", {
  id: int("id").autoincrement().primaryKey(),
  date: timestamp("date").notNull().unique(),
  gamesCompleted: int("gamesCompleted").notNull(),
  correctPredictions: int("correctPredictions").notNull(),
  dailyAccuracy: decimal("dailyAccuracy", { precision: 5, scale: 4 }).notNull(),
  rollingAccuracy7d: decimal("rollingAccuracy7d", { precision: 5, scale: 4 }),
  rollingAccuracy30d: decimal("rollingAccuracy30d", { precision: 5, scale: 4 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PredictionAccuracy = typeof predictionAccuracy.$inferSelect;
export type InsertPredictionAccuracy = typeof predictionAccuracy.$inferInsert;
