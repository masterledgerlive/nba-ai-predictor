CREATE TABLE `backtest_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`backtestRunId` varchar(64) NOT NULL,
	`modelVersion` varchar(64) NOT NULL,
	`startDate` timestamp NOT NULL,
	`endDate` timestamp NOT NULL,
	`totalGames` int NOT NULL,
	`correctPredictions` int NOT NULL,
	`accuracy` decimal(5,4) NOT NULL,
	`precision` decimal(5,4),
	`recall` decimal(5,4),
	`f1Score` decimal(5,4),
	`rocAuc` decimal(5,4),
	`confusionMatrix` json,
	`calibrationData` json,
	`modelComparison` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `backtest_results_id` PRIMARY KEY(`id`),
	CONSTRAINT `backtest_results_backtestRunId_unique` UNIQUE(`backtestRunId`)
);
--> statement-breakpoint
CREATE TABLE `divergence_alerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`homeTeam` varchar(10) NOT NULL,
	`awayTeam` varchar(10) NOT NULL,
	`gameDate` timestamp NOT NULL,
	`sportsbookProb` decimal(5,4) NOT NULL,
	`polymarketProb` decimal(5,4) NOT NULL,
	`mlProb` decimal(5,4) NOT NULL,
	`divergenceType` enum('sportsbook_vs_polymarket','sportsbook_vs_ml','polymarket_vs_ml','all_three') NOT NULL,
	`divergenceScore` decimal(5,4) NOT NULL,
	`potentialEdge` text,
	`alertSent` boolean DEFAULT false,
	`alertSentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `divergence_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `llm_interpretations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`homeTeam` varchar(10) NOT NULL,
	`awayTeam` varchar(10) NOT NULL,
	`predictionSummary` text NOT NULL,
	`divergenceAnalysis` text,
	`keyFactors` json,
	`confidenceExplanation` text,
	`generatedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `llm_interpretations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ml_predictions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`modelVersion` varchar(64) NOT NULL,
	`homeTeam` varchar(10) NOT NULL,
	`awayTeam` varchar(10) NOT NULL,
	`homeWinProb` decimal(5,4) NOT NULL,
	`awayWinProb` decimal(5,4) NOT NULL,
	`confidence` decimal(5,4) NOT NULL,
	`modelType` enum('xgboost','logistic','random_forest','ensemble') NOT NULL,
	`featureImportance` json,
	`predictedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ml_predictions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `nba_games` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`gameDate` timestamp NOT NULL,
	`season` varchar(10) NOT NULL,
	`homeTeamId` int NOT NULL,
	`homeTeam` varchar(10) NOT NULL,
	`awayTeamId` int NOT NULL,
	`awayTeam` varchar(10) NOT NULL,
	`homeScore` int,
	`awayScore` int,
	`homeWin` boolean,
	`status` enum('upcoming','live','completed') NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `nba_games_id` PRIMARY KEY(`id`),
	CONSTRAINT `nba_games_gameId_unique` UNIQUE(`gameId`)
);
--> statement-breakpoint
CREATE TABLE `nba_team_stats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`teamId` int NOT NULL,
	`team` varchar(10) NOT NULL,
	`isHome` boolean NOT NULL,
	`pts` decimal(5,2),
	`fgm` decimal(5,2),
	`fga` decimal(5,2),
	`fgPct` decimal(5,3),
	`fg3m` decimal(5,2),
	`fg3a` decimal(5,2),
	`fg3Pct` decimal(5,3),
	`ftm` decimal(5,2),
	`fta` decimal(5,2),
	`ftPct` decimal(5,3),
	`oreb` decimal(5,2),
	`dreb` decimal(5,2),
	`reb` decimal(5,2),
	`ast` decimal(5,2),
	`stl` decimal(5,2),
	`blk` decimal(5,2),
	`tov` decimal(5,2),
	`pf` decimal(5,2),
	`ptsRolling` decimal(5,2),
	`fgPctRolling` decimal(5,3),
	`fg3PctRolling` decimal(5,3),
	`ftPctRolling` decimal(5,3),
	`rebRolling` decimal(5,2),
	`astRolling` decimal(5,2),
	`tovRolling` decimal(5,2),
	`efg` decimal(5,3),
	`tovRate` decimal(5,3),
	`orebRate` decimal(5,3),
	`ftRate` decimal(5,3),
	`eloRating` decimal(7,2),
	`backToBack` boolean DEFAULT false,
	`daysRest` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `nba_team_stats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pipeline_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`runId` varchar(64) NOT NULL,
	`runDate` timestamp NOT NULL,
	`status` enum('pending','running','success','failed') NOT NULL,
	`gamesProcessed` int,
	`predictionsGenerated` int,
	`divergencesDetected` int,
	`alertsSent` int,
	`errorMessage` text,
	`startedAt` timestamp,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `pipeline_runs_id` PRIMARY KEY(`id`),
	CONSTRAINT `pipeline_runs_runId_unique` UNIQUE(`runId`)
);
--> statement-breakpoint
CREATE TABLE `polymarket_prices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`marketId` varchar(128) NOT NULL,
	`homeTeam` varchar(10) NOT NULL,
	`awayTeam` varchar(10) NOT NULL,
	`homeWinProb` decimal(5,4) NOT NULL,
	`awayWinProb` decimal(5,4) NOT NULL,
	`liquidity` decimal(15,2),
	`volume24h` decimal(15,2),
	`fetchedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `polymarket_prices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `prediction_accuracy` (
	`id` int AUTO_INCREMENT NOT NULL,
	`date` timestamp NOT NULL,
	`gamesCompleted` int NOT NULL,
	`correctPredictions` int NOT NULL,
	`dailyAccuracy` decimal(5,4) NOT NULL,
	`rollingAccuracy7d` decimal(5,4),
	`rollingAccuracy30d` decimal(5,4),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `prediction_accuracy_id` PRIMARY KEY(`id`),
	CONSTRAINT `prediction_accuracy_date_unique` UNIQUE(`date`)
);
--> statement-breakpoint
CREATE TABLE `sportsbook_lines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`gameId` varchar(64) NOT NULL,
	`source` enum('draftkings','fanduel') NOT NULL,
	`homeSpread` decimal(5,2),
	`awaySpread` decimal(5,2),
	`homeMoneyline` int,
	`awayMoneyline` int,
	`overUnder` decimal(5,1),
	`homeWinProb` decimal(5,4),
	`awayWinProb` decimal(5,4),
	`fetchedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sportsbook_lines_id` PRIMARY KEY(`id`)
);
