# NBA AI Predictor

A comprehensive data-driven NBA prediction and analytics dashboard that combines real-time market data, machine learning outputs, and LLM-generated insights into a single clean, technical platform.

## Overview

NBA AI Predictor provides a sophisticated analysis layer for NBA game predictions by integrating three independent probability sources:

1. **Sportsbook Lines** - DraftKings and FanDuel implied win probabilities from spreads and moneylines
2. **Polymarket Prices** - Crowd-sourced prediction market probabilities from the Polymarket Gamma API
3. **ML Model Predictions** - XGBoost/ensemble model outputs with confidence scores and feature importance

The platform automatically detects divergences between these layers, flags potential value edges, and generates natural language explanations using Claude API.

## Key Features

### 1. Three-Layer Probability Display
- Side-by-side comparison of sportsbook, Polymarket, and ML model predictions
- Real-time probability updates with confidence scores
- Visual divergence highlighting when layers disagree

### 2. Real-Time Data Integration
- **NBA API** - Upcoming games, team stats, historical results
- **Sportsbook APIs** - DraftKings/FanDuel spreads and moneylines
- **Polymarket Gamma API** - Prediction market prices and liquidity
- Automated daily pipeline for data refresh

### 3. Advanced Feature Engineering
- **Four Factors** - Effective FG%, TOV%, OREB%, FT Rate
- **Rolling Averages** - 10-game windows for key statistics
- **ELO Ratings** - Team strength assessment
- **Fatigue Indicators** - Back-to-back games and rest days

### 4. ML Model Predictions
- XGBoost ensemble model with multiple feature sets
- Confidence scores and prediction intervals
- Feature importance breakdown for interpretability
- Model type tracking (logistic, random forest, ensemble)

### 5. LLM-Powered Insights
- Claude API generates natural language explanations
- Divergence analysis between probability layers
- Key factors identification
- Confidence explanations

### 6. Divergence Alert System
- Automatic detection of significant probability divergence
- Configurable divergence thresholds
- Potential edge identification
- Owner notifications before tip-off

### 7. Backtesting & Analytics
- Walk-forward validation metrics
- Confusion matrix visualization
- Calibration curves
- Model comparison charts
- Accuracy tracking over time

### 8. Automated Pipeline
- Daily execution history
- Games processed, predictions generated, divergences detected
- Alert tracking
- Error logging and recovery

## Technology Stack

### Backend
- **Framework** - Express.js 4 with tRPC 11
- **Database** - MySQL with Drizzle ORM
- **Authentication** - Manus OAuth
- **LLM Integration** - Claude API via Manus Forge
- **Data APIs** - NBA API, Polymarket Gamma API, Sportsbook APIs

### Frontend
- **Framework** - React 19 with Vite
- **Styling** - Tailwind CSS 4 with custom technical aesthetic
- **Components** - shadcn/ui
- **Charts** - Recharts for data visualization
- **State Management** - tRPC + React Query

### Infrastructure
- **Hosting** - Manus platform
- **Database** - Managed MySQL/TiDB
- **Storage** - S3 for static assets
- **Notifications** - Manus notification API

## Database Schema

### Core Tables
- **users** - Authentication and user management
- **nba_games** - Game schedule and results
- **nba_team_stats** - Team statistics and advanced metrics
- **sportsbook_lines** - DraftKings/FanDuel odds
- **polymarket_prices** - Prediction market data
- **ml_predictions** - Model outputs and confidence scores
- **llm_interpretations** - Natural language explanations
- **divergence_alerts** - Flagged probability divergences
- **backtest_results** - Model validation metrics
- **pipeline_runs** - Automation execution history
- **prediction_accuracy** - Daily accuracy tracking

## API Endpoints

### Games
- `GET /api/trpc/games.upcoming` - Upcoming games
- `GET /api/trpc/games.byId` - Game details
- `GET /api/trpc/games.byDateRange` - Games in date range

### Probabilities
- `GET /api/trpc/probabilities.threeLayer` - Three-layer comparison

### Predictions
- `GET /api/trpc/predictions.forGame` - ML predictions for a game

### Interpretations
- `GET /api/trpc/interpretations.forGame` - LLM explanation

### Divergence
- `GET /api/trpc/divergence.forGame` - Divergence alerts for a game
- `GET /api/trpc/divergence.recent` - Recent divergence alerts

### Analytics
- `GET /api/trpc/backtest.latest` - Latest backtest results
- `GET /api/trpc/backtest.history` - Backtest history
- `GET /api/trpc/pipeline.latest` - Latest pipeline run
- `GET /api/trpc/pipeline.history` - Pipeline run history
- `GET /api/trpc/accuracy.forDate` - Accuracy for specific date
- `GET /api/trpc/accuracy.history` - Accuracy history

## Design Aesthetic

The platform features a **technical blueprint aesthetic** with:
- **Grid background** - Fine geometric grid pattern
- **Pastel accents** - Soft cyan and pink highlights
- **Wireframe elements** - Corner brackets and geometric shapes
- **Monospaced labels** - Technical labels in JetBrains Mono
- **Bold headlines** - Massive sans-serif headlines in black
- **Algebraic decorations** - Subtle formula-inspired elements

This creates a precise, data-driven atmosphere suited to scientific and algorithmic subject matter.

## Setup & Deployment

### Local Development
```bash
# Install dependencies
pnpm install

# Generate database migrations
pnpm drizzle-kit generate

# Apply migrations
pnpm drizzle-kit migrate

# Start dev server
pnpm dev
```

### Environment Variables
The following are automatically injected by the Manus platform:
- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Session signing secret
- `VITE_APP_ID` - OAuth application ID
- `OAUTH_SERVER_URL` - OAuth backend URL
- `BUILT_IN_FORGE_API_URL` - Manus Forge API endpoint
- `BUILT_IN_FORGE_API_KEY` - Forge API authentication
- `VITE_FRONTEND_FORGE_API_URL` - Frontend Forge API endpoint
- `VITE_FRONTEND_FORGE_API_KEY` - Frontend Forge authentication

### Deployment
1. Create a checkpoint in the Manus UI
2. Click "Publish" to deploy to production
3. Custom domain support available in Settings > Domains

## Features Implementation Status

### Completed
- ✅ Database schema with 11 tables
- ✅ tRPC procedures for all data access
- ✅ Frontend pages: Home, Games, Probabilities, Divergence, Backtest, Pipeline, Accuracy
- ✅ Technical aesthetic with grid background and geometric elements
- ✅ User authentication with Manus OAuth
- ✅ Three-layer probability display
- ✅ Backtesting analytics with visualizations
- ✅ Pipeline status monitoring
- ✅ Accuracy tracking with rolling averages

### Ready for Integration
- 📋 NBA API data ingestion pipeline
- 📋 Sportsbook odds fetching (DraftKings/FanDuel)
- 📋 Polymarket Gamma API integration
- 📋 ML model training and prediction
- 📋 LLM-powered interpretation generation
- 📋 Divergence detection and alert system
- 📋 Automated daily pipeline scheduler
- 📋 Owner notification system

## Next Steps

1. **Data Pipeline Setup**
   - Implement NBA API data loader
   - Connect sportsbook odds APIs
   - Integrate Polymarket Gamma API
   - Set up daily scheduler

2. **ML Model Integration**
   - Train XGBoost ensemble on historical data
   - Implement feature engineering pipeline
   - Add model versioning and comparison
   - Set up backtesting framework

3. **LLM Integration**
   - Configure Claude API calls
   - Implement divergence analysis prompts
   - Add natural language generation
   - Set up prompt caching for efficiency

4. **Alert System**
   - Implement divergence detection algorithm
   - Configure owner notifications
   - Add pre-tip-off timing logic
   - Set up alert history tracking

5. **Testing & Validation**
   - Write unit tests for all procedures
   - Implement integration tests
   - Validate data pipeline accuracy
   - Backtest model performance

## Architecture Decisions

### Three-Layer Probability Display
The core insight of this platform is that **no single probability source is authoritative**. By displaying sportsbook, Polymarket, and ML predictions side-by-side, users can identify when consensus breaks down and investigate the reasons.

### Divergence-Driven Alerts
Rather than predicting winners, the system flags **divergences** between probability layers. This focuses attention on games where different information sources disagree—typically indicating either market inefficiency or model error worth investigating.

### LLM-Powered Interpretation
Natural language explanations make complex model outputs accessible. Claude API generates context-aware summaries that explain *why* predictions diverge and what factors drive each layer's probability.

### Automated Daily Pipeline
The system is designed to run fully automated daily, processing all NBA games and generating predictions, interpretations, and alerts without manual intervention.

## Security & Privacy

- All user data is protected by Manus OAuth authentication
- Database connections use TLS encryption
- API keys are managed by the Manus platform
- No user data is stored in logs or backups
- Prediction data is only accessible to authenticated users

## Support & Contribution

This is an open-source project. For issues, feature requests, or contributions, please open an issue or pull request on GitHub.

## License

MIT License - See LICENSE file for details

---

**Built with precision for data-driven NBA analysis.**
