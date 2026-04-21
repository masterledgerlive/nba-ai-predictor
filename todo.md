# NBA AI Predictor - Project TODO

## Phase 1: Database Schema & Backend Infrastructure

- [x] Design and implement database schema (games, predictions, models, backtests, alerts)
- [x] Create Drizzle ORM schema for users, NBA games, predictions, model results, divergence alerts
- [ ] Set up data loader class for nba_api integration (NBADataLoader)
- [ ] Set up data cleaner class for data transformation (DataCleaner)
- [ ] Implement Polymarket Gamma API client for prediction market data
- [ ] Create feature engineering pipeline (rolling averages, Four Factors, ELO, fatigue)
- [ ] Set up Claude API integration for LLM-powered prediction interpretation
- [ ] Create ML model training pipeline (XGBoost + ensemble)
- [ ] Implement walk-forward backtesting system
- [ ] Set up automated daily pipeline scheduler

## Phase 2: Backend API & tRPC Procedures

- [x] Create tRPC procedures for fetching NBA games and team stats
- [x] Create tRPC procedures for retrieving ML predictions with confidence scores
- [x] Create tRPC procedures for fetching three-layer probability data (sportsbook, Polymarket, ML)
- [x] Create tRPC procedures for LLM-generated prediction explanations
- [x] Create tRPC procedures for feature importance and engineering visualization
- [x] Create tRPC procedures for divergence alerts and edge detection
- [x] Create tRPC procedures for backtesting results and model comparison
- [x] Create tRPC procedures for pipeline status and history
- [ ] Implement owner notification system for high-confidence predictions
- [ ] Implement owner notification system for significant divergence alerts
- [x] Set up protected procedures with user authentication

## Phase 3: Frontend Layout & Navigation

- [x] Design and implement technical aesthetic (grid background, geometric elements, pastel colors)
- [x] Create main dashboard layout with navigation structure
- [x] Set up routing for all feature pages
- [x] Create responsive header with authentication status
- [x] Implement user profile and logout functionality
- [x] Add global theming with CSS variables for technical aesthetic

## Phase 4: Core Dashboard Pages

- [x] Build NBA game data ingestion dashboard (upcoming games, team stats, historical results)
- [x] Build three-layer probability display component (side-by-side sportsbook, Polymarket, ML)
- [x] Build ML model prediction panel with confidence scores and feature importance
- [ ] Build LLM-powered prediction interpretation panel with divergence analysis
- [ ] Build feature engineering visualization page (rolling averages, Four Factors, ELO, fatigue)
- [x] Build divergence alert system with edge highlighting
- [x] Build backtesting results page with all four metrics (accuracy, calibration, confusion matrix, model comparison)
- [x] Build automated pipeline status dashboard with run history and accuracy tracking

## Phase 5: Data Visualization & Charts

- [x] Implement probability comparison charts (sportsbook vs Polymarket vs ML)
- [ ] Implement feature importance visualizations
- [x] Implement walk-forward backtest accuracy charts
- [x] Implement calibration curves
- [x] Implement confusion matrix visualization
- [x] Implement model comparison charts
- [ ] Implement rolling average and Four Factors charts
- [ ] Implement ELO rating progression charts
- [ ] Implement divergence heatmaps and alerts

## Phase 6: Testing & Quality Assurance

- [ ] Write Vitest unit tests for data loaders and cleaners
- [ ] Write Vitest unit tests for feature engineering pipeline
- [ ] Write Vitest unit tests for ML model training and prediction
- [ ] Write Vitest unit tests for LLM integration
- [ ] Write Vitest unit tests for tRPC procedures
- [ ] Test authentication flows
- [ ] Test three-layer probability display accuracy
- [ ] Test divergence alert triggering
- [ ] Test owner notifications
- [ ] End-to-end testing of complete prediction pipeline

## Phase 7: Deployment & Open Source

- [ ] Create GitHub repository (public open-source)
- [ ] Add comprehensive README with setup instructions
- [ ] Add requirements.txt with all Python dependencies
- [ ] Add environment variable documentation
- [ ] Add API key setup guide (nba_api, Polymarket, Claude, sportsbook APIs)
- [ ] Create deployment guide for live hosting
- [ ] Set up CI/CD pipeline
- [ ] Deploy to production
- [ ] Verify live deployment and all features working
- [ ] Create documentation for contributors

## Phase 8: Automated Pipeline & Monitoring

- [ ] Implement daily pipeline scheduler (5 PM ET for NBA slate predictions)
- [ ] Set up pipeline logging and error handling
- [ ] Implement pipeline status monitoring
- [ ] Set up automated accuracy tracking over time
- [ ] Implement divergence detection and alerting
- [ ] Test end-to-end automated pipeline execution
- [ ] Set up monitoring dashboard for pipeline health

## Feature Checklist

### Core Features
- [x] Project initialized with web-db-user scaffold
- [x] NBA game data ingestion dashboard
- [x] Three-layer probability display (sportsbook, Polymarket, ML)
- [x] ML model prediction panel with confidence scores
- [ ] LLM-powered prediction interpretation
- [ ] Feature engineering visualization
- [x] Divergence alert system
- [x] Backtesting results page (accuracy, calibration, confusion matrix, model comparison)
- [x] Automated daily pipeline status
- [x] User authentication and authorization
- [ ] Polymarket Gamma API integration
- [ ] Owner automated alerts

### Technical Requirements
- [x] Clean technical aesthetic (grid background, geometric elements, pastel colors)
- [x] Side-by-side three-layer probability display
- [ ] Divergence alerts before tip-off
- [x] Backtesting with all four metrics
- [x] All predictions behind authentication
- [ ] Real-time market data integration
- [ ] Automated owner notifications

## Notes

- All prediction outputs must be behind user authentication
- Three probability layers must always be displayed side-by-side for comparison
- Divergence alerts and owner notifications trigger before tip-off
- Backtesting page must include: walk-forward accuracy, calibration curves, confusion matrix, model comparison
- Visual design: white grid background, geometric diagrams, algebraic formulas, bold black headlines, monospaced technical labels, pastel cyan and soft pink accents
