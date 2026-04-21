import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertTriangle, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Divergence() {
  const { isAuthenticated } = useAuth();
  const { data: alerts, isLoading } = trpc.divergence.recent.useQuery({ limit: 20 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view divergence alerts.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground mb-4">← Back</a>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Divergence Alerts</h1>
          <p className="text-muted-foreground mt-2">
            Games where Polymarket and sportsbook odds diverge from ML predictions
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !alerts || alerts.length === 0 ? (
          <Card className="p-8 text-center border-2 border-border">
            <Zap className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No divergence alerts</h3>
            <p className="text-muted-foreground">All probability layers are aligned</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card
                key={alert.id}
                className="p-6 border-2 border-border hover:border-primary/50 transition-colors wireframe-box"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold">
                        {alert.awayTeam} @ {alert.homeTeam}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {alert.divergenceType.replace(/_/g, " ").toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(alert.gameDate).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      <span className="font-bold text-lg text-orange-600">
                        {(parseFloat(alert.divergenceScore.toString()) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Divergence Score</p>
                  </div>
                </div>

                {/* Probability Comparison */}
                <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Sportsbook</p>
                    <p className="text-xl font-bold text-cyan-600">
                      {(parseFloat(alert.sportsbookProb.toString()) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Polymarket</p>
                    <p className="text-xl font-bold text-pink-600">
                      {(parseFloat(alert.polymarketProb.toString()) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">ML Model</p>
                    <p className="text-xl font-bold text-cyan-600">
                      {(parseFloat(alert.mlProb.toString()) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>

                {/* Potential Edge */}
                {alert.potentialEdge && (
                  <div className="p-3 bg-accent-cyan rounded-lg">
                    <p className="text-xs font-semibold text-foreground mb-1">Potential Edge</p>
                    <p className="text-sm text-foreground">{alert.potentialEdge}</p>
                  </div>
                )}

                {/* Alert Status */}
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    {alert.alertSent ? "✓ Alert sent" : "Pending alert"}
                  </p>
                  {alert.alertSentAt && (
                    <p className="text-xs text-muted-foreground">
                      {new Date(alert.alertSentAt).toLocaleTimeString()}
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
