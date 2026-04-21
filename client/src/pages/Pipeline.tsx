import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Loader2, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Pipeline() {
  const { isAuthenticated } = useAuth();
  const { data: latest, isLoading: latestLoading } = trpc.pipeline.latest.useQuery();
  const { data: history } = trpc.pipeline.history.useQuery({ limit: 20 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view pipeline status.</p>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case "running":
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-50 border-green-200";
      case "failed":
        return "bg-red-50 border-red-200";
      case "running":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-yellow-50 border-yellow-200";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground mb-4">← Back</a>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Pipeline Status</h1>
          <p className="text-muted-foreground mt-2">
            Automated daily pipeline execution history and metrics
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {latestLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Latest Run */}
            {latest && (
              <Card className={`p-6 border-2 ${getStatusColor(latest.status)} wireframe-box`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(latest.status)}
                    <div>
                      <h3 className="font-bold text-lg">Latest Pipeline Run</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(latest.runDate).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      latest.status === "success"
                        ? "bg-green-100 text-green-800"
                        : latest.status === "failed"
                          ? "bg-red-100 text-red-800"
                          : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {latest.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Games Processed</p>
                    <p className="text-2xl font-bold text-cyan-600">{latest.gamesProcessed || 0}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Predictions Generated</p>
                    <p className="text-2xl font-bold text-pink-600">
                      {latest.predictionsGenerated || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Divergences Detected</p>
                    <p className="text-2xl font-bold text-cyan-600">
                      {latest.divergencesDetected || 0}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Alerts Sent</p>
                    <p className="text-2xl font-bold text-pink-600">{latest.alertsSent || 0}</p>
                  </div>
                </div>

                {latest.errorMessage && (
                  <div className="p-3 bg-red-100 border border-red-300 rounded-lg mt-4">
                    <p className="text-xs font-semibold text-red-800 mb-1">Error</p>
                    <p className="text-sm text-red-700">{latest.errorMessage}</p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  {latest.startedAt && (
                    <p>Started: {new Date(latest.startedAt).toLocaleTimeString()}</p>
                  )}
                  {latest.completedAt && (
                    <p>Completed: {new Date(latest.completedAt).toLocaleTimeString()}</p>
                  )}
                </div>
              </Card>
            )}

            {/* Run History */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Run History</h2>
              <div className="space-y-3">
                {history?.map((run) => (
                  <Card
                    key={run.runId}
                    className={`p-4 border-2 ${getStatusColor(run.status)} transition-colors hover:shadow-md`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        {getStatusIcon(run.status)}
                        <div className="flex-1">
                          <p className="font-semibold text-sm">
                            {new Date(run.runDate).toLocaleDateString()} at{" "}
                            {new Date(run.runDate).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {run.gamesProcessed} games • {run.predictionsGenerated} predictions •{" "}
                            {run.divergencesDetected} divergences
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            run.status === "success"
                              ? "bg-green-100 text-green-800"
                              : run.status === "failed"
                                ? "bg-red-100 text-red-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {run.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
