import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getUpcomingGames,
  getGameById,
  getGamesByDateRange,
  getTeamStatsForGame,
  getSportsbookLinesForGame,
  getPolymarketPricesForGame,
  getMlPredictionForGame,
  getLlmInterpretationForGame,
  getDivergenceAlertsForGame,
  getRecentDivergenceAlerts,
  getLatestBacktestResults,
  getBacktestResultsHistory,
  getLatestPipelineRun,
  getPipelineRunHistory,
  getPredictionAccuracyForDate,
  getPredictionAccuracyHistory,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ NBA Games ============
  games: router({
    upcoming: protectedProcedure
      .input(z.object({ limit: z.number().default(20) }))
      .query(async ({ input }) => {
        return await getUpcomingGames(input.limit);
      }),

    byId: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        return await getGameById(input.gameId);
      }),

    byDateRange: protectedProcedure
      .input(
        z.object({
          startDate: z.date(),
          endDate: z.date(),
        })
      )
      .query(async ({ input }) => {
        return await getGamesByDateRange(input.startDate, input.endDate);
      }),
  }),

  // ============ Team Stats ============
  teamStats: router({
    forGame: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        return await getTeamStatsForGame(input.gameId);
      }),
  }),

  // ============ Three-Layer Probabilities ============
  probabilities: router({
    threeLayer: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        const [sportsbook, polymarket, mlPred] = await Promise.all([
          getSportsbookLinesForGame(input.gameId),
          getPolymarketPricesForGame(input.gameId),
          getMlPredictionForGame(input.gameId),
        ]);

        return {
          gameId: input.gameId,
          sportsbook: sportsbook.length > 0 ? sportsbook[0] : null,
          polymarket: polymarket.length > 0 ? polymarket[0] : null,
          mlModel: mlPred,
        };
      }),
  }),

  // ============ ML Predictions ============
  predictions: router({
    forGame: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        return await getMlPredictionForGame(input.gameId);
      }),
  }),

  // ============ LLM Interpretations ============
  interpretations: router({
    forGame: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        return await getLlmInterpretationForGame(input.gameId);
      }),
  }),

  // ============ Divergence Alerts ============
  divergence: router({
    forGame: protectedProcedure
      .input(z.object({ gameId: z.string() }))
      .query(async ({ input }) => {
        return await getDivergenceAlertsForGame(input.gameId);
      }),

    recent: protectedProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(async ({ input }) => {
        return await getRecentDivergenceAlerts(input.limit);
      }),
  }),

  // ============ Backtesting ============
  backtest: router({
    latest: protectedProcedure.query(async () => {
      return await getLatestBacktestResults();
    }),

    history: protectedProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(async ({ input }) => {
        return await getBacktestResultsHistory(input.limit);
      }),
  }),

  // ============ Pipeline Status ============
  pipeline: router({
    latest: protectedProcedure.query(async () => {
      return await getLatestPipelineRun();
    }),

    history: protectedProcedure
      .input(z.object({ limit: z.number().default(20) }))
      .query(async ({ input }) => {
        return await getPipelineRunHistory(input.limit);
      }),
  }),

  // ============ Prediction Accuracy ============
  accuracy: router({
    forDate: protectedProcedure
      .input(z.object({ date: z.date() }))
      .query(async ({ input }) => {
        return await getPredictionAccuracyForDate(input.date);
      }),

    history: protectedProcedure
      .input(z.object({ days: z.number().default(30) }))
      .query(async ({ input }) => {
        return await getPredictionAccuracyHistory(input.days);
      }),
  }),
});

export type AppRouter = typeof appRouter;
