import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Probabilities() {
  const { isAuthenticated } = useAuth();
  const { data: games } = trpc.games.upcoming.useQuery({ limit: 10 });
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);

  const { data: probabilities, isLoading } = trpc.probabilities.threeLayer.useQuery(
    { gameId: selectedGameId || "" },
    { enabled: !!selectedGameId }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view probabilities.</p>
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
          <h1 className="text-3xl font-bold text-foreground">Three-Layer Probabilities</h1>
          <p className="text-muted-foreground mt-2">
            Compare sportsbook, Polymarket, and ML model predictions side-by-side
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Game Selection */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-2 border-border">
              <h3 className="font-bold text-lg mb-4">Select Game</h3>
              <div className="space-y-2">
                {games?.map((game) => (
                  <button
                    key={game.gameId}
                    onClick={() => setSelectedGameId(game.gameId)}
                    className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                      selectedGameId === game.gameId
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <p className="font-semibold text-sm">
                      {game.awayTeam} @ {game.homeTeam}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(game.gameDate).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Probability Display */}
          <div className="lg:col-span-2">
            {!selectedGameId ? (
              <Card className="p-12 text-center border-2 border-border">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Select a game to view probabilities</p>
              </Card>
            ) : isLoading ? (
              <Card className="p-12 flex items-center justify-center border-2 border-border">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </Card>
            ) : probabilities ? (
              <div className="space-y-4">
                {/* Game Header */}
                <Card className="p-6 border-2 border-border">
                  <h2 className="text-2xl font-bold">
                    {probabilities.gameId}
                  </h2>
                </Card>

                {/* Three-Layer Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Sportsbook */}
                  <Card className="p-6 border-2 border-border wireframe-box">
                    <h3 className="font-bold text-sm mb-4 text-cyan-600">SPORTSBOOK LINES</h3>
                    {probabilities.sportsbook ? (
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Home Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.sportsbook.homeWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Away Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.sportsbook.awayWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">Spread</p>
                          <p className="text-sm font-mono">
                            {probabilities.sportsbook.homeSpread}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm">No data available</p>
                    )}
                  </Card>

                  {/* Polymarket */}
                  <Card className="p-6 border-2 border-border wireframe-box">
                    <h3 className="font-bold text-sm mb-4 text-pink-600">POLYMARKET PRICES</h3>
                    {probabilities.polymarket ? (
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Home Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.polymarket.homeWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Away Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.polymarket.awayWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">24h Volume</p>
                          <p className="text-sm font-mono">
                            ${probabilities.polymarket.volume24h || "N/A"}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm">No data available</p>
                    )}
                  </Card>

                  {/* ML Model */}
                  <Card className="p-6 border-2 border-border wireframe-box">
                    <h3 className="font-bold text-sm mb-4 text-cyan-600">ML MODEL</h3>
                    {probabilities.mlModel ? (
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Home Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.mlModel.homeWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Away Win Probability</p>
                          <p className="text-2xl font-bold text-foreground">
                            {(
                              parseFloat(
                                probabilities.mlModel.awayWinProb?.toString() || "0"
                              ) * 100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted-foreground">Confidence</p>
                          <p className="text-sm font-mono">
                            {(
                              parseFloat(probabilities.mlModel.confidence?.toString() || "0") *
                              100
                            ).toFixed(1)}
                            %
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground text-sm">No data available</p>
                    )}
                  </Card>
                </div>
              </div>
            ) : (
              <Card className="p-12 text-center border-2 border-border">
                <p className="text-muted-foreground">No probability data available</p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
