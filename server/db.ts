import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  nbaGames,
  nbaTeamStats,
  sportsbookLines,
  polymarketPrices,
  mlPredictions,
  llmInterpretations,
  divergenceAlerts,
  backtestResults,
  pipelineRuns,
  predictionAccuracy,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ NBA Games ============

export async function getUpcomingGames(limit: number = 20) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(nbaGames)
    .where(eq(nbaGames.status, "upcoming"))
    .orderBy(nbaGames.gameDate)
    .limit(limit);
}

export async function getGameById(gameId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(nbaGames)
    .where(eq(nbaGames.gameId, gameId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getGamesByDateRange(startDate: Date, endDate: Date) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(nbaGames)
    .where(and(gte(nbaGames.gameDate, startDate), lte(nbaGames.gameDate, endDate)))
    .orderBy(nbaGames.gameDate);
}

// ============ Team Stats ============

export async function getTeamStatsForGame(gameId: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(nbaTeamStats)
    .where(eq(nbaTeamStats.gameId, gameId));
}

// ============ Sportsbook Lines ============

export async function getSportsbookLinesForGame(gameId: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(sportsbookLines)
    .where(eq(sportsbookLines.gameId, gameId))
    .orderBy(desc(sportsbookLines.fetchedAt))
    .limit(1);
}

// ============ Polymarket Prices ============

export async function getPolymarketPricesForGame(gameId: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(polymarketPrices)
    .where(eq(polymarketPrices.gameId, gameId))
    .orderBy(desc(polymarketPrices.fetchedAt))
    .limit(1);
}

// ============ ML Predictions ============

export async function getMlPredictionForGame(gameId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(mlPredictions)
    .where(eq(mlPredictions.gameId, gameId))
    .orderBy(desc(mlPredictions.predictedAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ LLM Interpretations ============

export async function getLlmInterpretationForGame(gameId: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(llmInterpretations)
    .where(eq(llmInterpretations.gameId, gameId))
    .orderBy(desc(llmInterpretations.generatedAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// ============ Divergence Alerts ============

export async function getDivergenceAlertsForGame(gameId: string) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(divergenceAlerts)
    .where(eq(divergenceAlerts.gameId, gameId))
    .orderBy(desc(divergenceAlerts.divergenceScore));
}

export async function getRecentDivergenceAlerts(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(divergenceAlerts)
    .where(eq(divergenceAlerts.alertSent, false))
    .orderBy(desc(divergenceAlerts.divergenceScore))
    .limit(limit);
}

// ============ Backtest Results ============

export async function getLatestBacktestResults() {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(backtestResults)
    .orderBy(desc(backtestResults.createdAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getBacktestResultsHistory(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(backtestResults)
    .orderBy(desc(backtestResults.createdAt))
    .limit(limit);
}

// ============ Pipeline Runs ============

export async function getLatestPipelineRun() {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(pipelineRuns)
    .orderBy(desc(pipelineRuns.createdAt))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getPipelineRunHistory(limit: number = 20) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(pipelineRuns)
    .orderBy(desc(pipelineRuns.runDate))
    .limit(limit);
}

// ============ Prediction Accuracy ============

export async function getPredictionAccuracyForDate(date: Date) {
  const db = await getDb();
  if (!db) return null;

  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const result = await db
    .select()
    .from(predictionAccuracy)
    .where(and(gte(predictionAccuracy.date, startOfDay), lte(predictionAccuracy.date, endOfDay)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getPredictionAccuracyHistory(days: number = 30) {
  const db = await getDb();
  if (!db) return [];

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return await db
    .select()
    .from(predictionAccuracy)
    .where(gte(predictionAccuracy.date, startDate))
    .orderBy(desc(predictionAccuracy.date));
}
