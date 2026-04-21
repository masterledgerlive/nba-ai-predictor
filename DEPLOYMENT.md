# NBA AI Predictor - Deployment Guide

This guide covers deploying the NBA AI Predictor to production on the Manus platform or other hosting providers.

## Quick Start - Manus Platform (Recommended)

The NBA AI Predictor is built on the Manus platform and includes all necessary integrations for seamless deployment.

### Prerequisites
- Manus account with web-db-user project capability
- GitHub account (for source control)
- Claude API access (via Manus Forge)

### Deploy on Manus

1. **Clone the Repository**
   ```bash
   git clone https://github.com/masterledgerlive/nba-ai-predictor.git
   cd nba-ai-predictor
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Generate Database Migrations**
   ```bash
   pnpm drizzle-kit generate
   ```

4. **Create a New Manus Project**
   - Visit the Manus dashboard
   - Create a new project with "web-db-user" features
   - Copy the project ID

5. **Configure Environment**
   - The following are automatically injected by Manus:
     - `DATABASE_URL` - MySQL connection string
     - `JWT_SECRET` - Session signing secret
     - `VITE_APP_ID` - OAuth application ID
     - `OAUTH_SERVER_URL` - OAuth backend URL
     - `BUILT_IN_FORGE_API_URL` - Manus Forge API endpoint
     - `BUILT_IN_FORGE_API_KEY` - Forge API authentication

6. **Deploy**
   ```bash
   # Push to your Manus project
   git push origin main
   
   # Or use the Manus CLI
   manus deploy
   ```

7. **Verify Deployment**
   - Check the Manus dashboard for deployment status
   - Access your live site at the provided URL
   - Test the authentication flow and data endpoints

## Custom Domain Setup

After deployment on Manus:

1. **Configure Custom Domain**
   - Go to Settings > Domains in the Manus dashboard
   - Purchase a new domain or connect an existing one
   - Follow the DNS configuration instructions

2. **Enable HTTPS**
   - Manus automatically provisions SSL certificates
   - HTTPS is enabled by default

## Data Pipeline Setup

### NBA API Integration

The project includes placeholders for NBA API integration. To enable:

1. **Install NBA API Package**
   ```bash
   pnpm add nba_api
   ```

2. **Create Data Loader**
   ```typescript
   // server/dataloaders/nbaLoader.ts
   import { NBADataLoader } from 'nba_api';
   
   export async function loadNBAGames() {
     const loader = new NBADataLoader();
     const games = await loader.getUpcomingGames();
     // Store in database
   }
   ```

3. **Schedule Daily Pipeline**
   ```typescript
   // server/scheduler.ts
   import cron from 'node-cron';
   
   cron.schedule('0 5 * * *', async () => {
     await loadNBAGames();
     await generatePredictions();
     await detectDivergences();
   });
   ```

### Polymarket Gamma API Integration

1. **Get API Credentials**
   - Register at Polymarket
   - Generate API keys from your account settings

2. **Create Polymarket Client**
   ```typescript
   // server/clients/polymarketClient.ts
   export async function getPolymarketPrices(gameId: string) {
     const response = await fetch(
       `https://gamma-api.polymarket.com/markets?gameId=${gameId}`,
       {
         headers: {
           Authorization: `Bearer ${process.env.POLYMARKET_API_KEY}`
         }
       }
     );
     return response.json();
   }
   ```

3. **Store Market Data**
   ```typescript
   // server/db.ts
   export async function storePolymarketPrices(gameId: string, prices: any) {
     const db = await getDb();
     await db.insert(polymarketPrices).values({
       gameId,
       homeWinPrice: prices.home_win,
       awayWinPrice: prices.away_win,
       timestamp: new Date()
     });
   }
   ```

### Sportsbook Odds Integration

1. **Get Sportsbook API Access**
   - DraftKings API: https://sportsbook-api.draftkings.com
   - FanDuel API: https://api.fanduel.com

2. **Create Sportsbook Client**
   ```typescript
   // server/clients/sportsbookClient.ts
   export async function getSportsbookOdds(gameId: string) {
     const [dk, fd] = await Promise.all([
       fetchDraftKingsOdds(gameId),
       fetchFanDuelOdds(gameId)
     ]);
     return { draftkings: dk, fanduel: fd };
   }
   ```

3. **Store Odds Data**
   ```typescript
   // server/db.ts
   export async function storeSportsbookLines(gameId: string, odds: any) {
     const db = await getDb();
     await db.insert(sportsbookLines).values({
       gameId,
       source: 'draftkings',
       spread: odds.draftkings.spread,
       moneyline: odds.draftkings.moneyline,
       timestamp: new Date()
     });
   }
   ```

## ML Model Integration

### Training Pipeline

1. **Prepare Training Data**
   ```typescript
   // server/ml/dataPrep.ts
   export async function prepareTrainingData() {
     const db = await getDb();
     const games = await db.select().from(nbaGames).limit(1000);
     const features = games.map(g => extractFeatures(g));
     return { features, labels: games.map(g => g.homeTeamWon) };
   }
   ```

2. **Train XGBoost Model**
   ```typescript
   // server/ml/trainer.ts
   import * as xgboost from 'xgboost';
   
   export async function trainModel() {
     const { features, labels } = await prepareTrainingData();
     const model = new xgboost.XGBClassifier({
       nEstimators: 100,
       maxDepth: 5,
       learningRate: 0.1
     });
     await model.fit(features, labels);
     return model;
   }
   ```

3. **Generate Predictions**
   ```typescript
   // server/ml/predictor.ts
   export async function predictGame(gameId: string) {
     const model = await loadTrainedModel();
     const features = await extractGameFeatures(gameId);
     const prediction = await model.predict([features]);
     return {
       homeWinProb: prediction[0],
       confidence: getConfidence(prediction),
       modelType: 'xgboost'
     };
   }
   ```

## LLM Integration

### Claude API Setup

1. **Configure Claude API**
   - Claude API is available via Manus Forge
   - No additional setup required - credentials are injected

2. **Generate Prediction Explanations**
   ```typescript
   // server/llm/interpreter.ts
   import { invokeLLM } from './server/_core/llm';
   
   export async function generatePredictionExplanation(gameId: string) {
     const prediction = await getPrediction(gameId);
     const polymarket = await getPolymarketPrices(gameId);
     const sportsbook = await getSportsbookOdds(gameId);
     
     const response = await invokeLLM({
       messages: [
         {
           role: 'system',
           content: 'You are an NBA prediction analyst. Explain predictions with divergence analysis.'
         },
         {
           role: 'user',
           content: `
             Game: ${gameId}
             ML Prediction: ${prediction.homeWinProb}%
             Polymarket: ${polymarket.homeWinPrice}%
             Sportsbook: ${sportsbook.spread}
             
             Provide a natural language explanation of this prediction.
           `
         }
       ]
     });
     
     return response.choices[0].message.content;
   }
   ```

## Monitoring & Alerts

### Pipeline Monitoring

1. **Set Up Logging**
   ```typescript
   // server/logger.ts
   export function logPipelineRun(status: string, details: any) {
     const db = await getDb();
     await db.insert(pipelineRuns).values({
       runDate: new Date(),
       status,
       gamesProcessed: details.gamesProcessed,
       predictionsGenerated: details.predictionsGenerated,
       divergencesDetected: details.divergencesDetected,
       alertsSent: details.alertsSent
     });
   }
   ```

2. **Owner Notifications**
   ```typescript
   // server/notifications.ts
   export async function notifyOwnerOfDivergence(gameId: string) {
     const divergence = await getDivergenceAlert(gameId);
     
     await notifyOwner({
       title: 'High-Confidence Divergence Detected',
       content: `Game ${gameId}: ML model diverges significantly from market consensus`
     });
   }
   ```

### Health Checks

1. **Database Health**
   ```bash
   curl https://your-domain.com/api/health/db
   ```

2. **Pipeline Status**
   ```bash
   curl https://your-domain.com/api/trpc/pipeline.latest
   ```

## Scaling & Performance

### Database Optimization

1. **Add Indexes**
   ```sql
   CREATE INDEX idx_games_date ON nba_games(gameDate);
   CREATE INDEX idx_predictions_game ON ml_predictions(gameId);
   CREATE INDEX idx_divergence_game ON divergence_alerts(gameId);
   ```

2. **Connection Pooling**
   - Manus automatically manages connection pooling
   - Adjust pool size in DATABASE_URL if needed

### Frontend Optimization

1. **Enable Caching**
   ```typescript
   // client/src/lib/trpc.ts
   const trpc = createTRPCReact<AppRouter>({
     links: [
       httpBatchLink({
         url: '/api/trpc',
         cache: 'force-cache'
       })
     ]
   });
   ```

2. **Code Splitting**
   - Vite automatically handles code splitting
   - Routes are lazy-loaded for better performance

## Troubleshooting

### Common Issues

**Database Connection Errors**
- Verify `DATABASE_URL` is set correctly
- Check database credentials in Manus dashboard
- Ensure SSL is enabled for remote connections

**OAuth Login Failures**
- Verify `VITE_APP_ID` matches your Manus OAuth application
- Check `OAUTH_SERVER_URL` is correct
- Clear browser cookies and try again

**API Rate Limiting**
- Implement exponential backoff for API calls
- Cache responses when possible
- Contact API providers for higher limits

**Memory Issues**
- Monitor server logs in Manus dashboard
- Optimize database queries
- Implement pagination for large datasets

## Support & Contribution

For issues or questions:
1. Check the [README.md](./README.md) for architecture details
2. Review [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines
3. Open an issue on GitHub: https://github.com/masterledgerlive/nba-ai-predictor/issues

## License

MIT License - See LICENSE file for details
