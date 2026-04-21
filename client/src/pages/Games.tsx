import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, Calendar, Users } from "lucide-react";
import { Link } from "wouter";

export default function Games() {
  const { isAuthenticated } = useAuth();
  const { data: games, isLoading } = trpc.games.upcoming.useQuery({ limit: 20 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view games.</p>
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
          <h1 className="text-3xl font-bold text-foreground">Upcoming NBA Games</h1>
          <p className="text-muted-foreground mt-2">Today's slate with team stats and predictions</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !games || games.length === 0 ? (
          <Card className="p-8 text-center">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No upcoming games</h3>
            <p className="text-muted-foreground">Check back later for the next NBA slate</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {games.map((game) => (
              <Link key={game.gameId} href={`/game/${game.gameId}`}>
                <a className="block">
                  <Card className="p-6 hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="font-bold text-lg">{game.awayTeam}</p>
                            <p className="text-xs text-muted-foreground">Away</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground font-mono">vs</p>
                          </div>
                          <div className="text-center">
                            <p className="font-bold text-lg">{game.homeTeam}</p>
                            <p className="text-xs text-muted-foreground">Home</p>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-mono text-muted-foreground">
                          {new Date(game.gameDate).toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "America/New_York",
                          })}{" "}
                          ET
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(game.gameDate).toLocaleDateString()}
                        </p>
                      </div>

                      <Button variant="ghost" size="sm" className="ml-4">
                        View Details →
                      </Button>
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
