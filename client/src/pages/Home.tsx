import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Loader2, TrendingUp, Zap, BarChart3 } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <div className="max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
              NBA AI Predictor
            </h1>
            <p className="text-xl text-muted-foreground">
              Data-driven predictions powered by machine learning, market intelligence, and LLM insights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
            <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
              <TrendingUp className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Three-Layer Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Sportsbook odds, Polymarket prices, and ML predictions side-by-side
              </p>
            </Card>

            <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Smart Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Divergence detection and automated notifications for value edges
              </p>
            </Card>

            <Card className="p-6 border-2 border-border hover:border-primary/50 transition-colors">
              <BarChart3 className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Advanced Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Backtesting, feature importance, and accuracy tracking
              </p>
            </Card>
          </div>

          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="px-8 py-6 text-lg font-semibold"
          >
            Sign In with Manus
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">NBA AI Predictor</h1>
            <p className="text-sm text-muted-foreground">Welcome, {user?.name || "User"}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Upcoming Games */}
          <Link href="/games">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Upcoming Games</h3>
                    <p className="text-sm text-muted-foreground">Today's NBA slate</p>
                  </div>
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">View →</p>
              </Card>
            </a>
          </Link>

          {/* Three-Layer Probabilities */}
          <Link href="/probabilities">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Probabilities</h3>
                    <p className="text-sm text-muted-foreground">Three-layer comparison</p>
                  </div>
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">Analyze →</p>
              </Card>
            </a>
          </Link>

          {/* Divergence Alerts */}
          <Link href="/divergence">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Divergence Alerts</h3>
                    <p className="text-sm text-muted-foreground">Value edges detected</p>
                  </div>
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">Check →</p>
              </Card>
            </a>
          </Link>

          {/* Backtesting */}
          <Link href="/backtest">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Backtesting</h3>
                    <p className="text-sm text-muted-foreground">Model performance metrics</p>
                  </div>
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">Review →</p>
              </Card>
            </a>
          </Link>

          {/* Pipeline Status */}
          <Link href="/pipeline">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Pipeline Status</h3>
                    <p className="text-sm text-muted-foreground">Automation history</p>
                  </div>
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">Monitor →</p>
              </Card>
            </a>
          </Link>

          {/* Accuracy Tracking */}
          <Link href="/accuracy">
            <a className="block">
              <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Accuracy Tracking</h3>
                    <p className="text-sm text-muted-foreground">30-day performance</p>
                  </div>
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">Analyze →</p>
              </Card>
            </a>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="mt-16 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Real-Time Data Integration</h3>
                <p className="text-sm text-muted-foreground">
                  NBA API, DraftKings/FanDuel spreads, and Polymarket prediction market data
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Advanced Feature Engineering</h3>
                <p className="text-sm text-muted-foreground">
                  Four Factors, ELO ratings, rolling averages, and fatigue indicators
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">ML Model Predictions</h3>
                <p className="text-sm text-muted-foreground">
                  XGBoost ensemble with confidence scores and feature importance breakdown
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">LLM-Powered Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Claude API generates natural language explanations and divergence analysis
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
