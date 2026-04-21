import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

export default function Backtest() {
  const { isAuthenticated } = useAuth();
  const { data: latestBacktest, isLoading } = trpc.backtest.latest.useQuery();
  const { data: history } = trpc.backtest.history.useQuery({ limit: 10 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view backtest results.</p>
      </div>
    );
  }

  // Prepare data for confusion matrix visualization
  const confusionData = latestBacktest?.confusionMatrix
    ? [
        { name: "True Positive", value: (latestBacktest.confusionMatrix as any).tp || 0 },
        { name: "True Negative", value: (latestBacktest.confusionMatrix as any).tn || 0 },
        { name: "False Positive", value: (latestBacktest.confusionMatrix as any).fp || 0 },
        { name: "False Negative", value: (latestBacktest.confusionMatrix as any).fn || 0 },
      ]
    : [];

  // Prepare data for calibration curve
  const calibrationData = latestBacktest?.calibrationData
    ? (latestBacktest.calibrationData as any[]).map((item: any) => ({
        bin: item.probBin,
        accuracy: parseFloat(item.accuracy.toString()) * 100,
      }))
    : [];

  // Prepare data for model comparison
  const modelComparisonData = latestBacktest?.modelComparison
    ? (latestBacktest.modelComparison as any[]).map((item: any) => ({
        model: item.modelType,
        accuracy: parseFloat(item.accuracy.toString()) * 100,
      }))
    : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground mb-4">← Back</a>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Backtesting Results</h1>
          <p className="text-muted-foreground mt-2">
            Walk-forward validation metrics, calibration curves, confusion matrix, and model comparison
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !latestBacktest ? (
          <Card className="p-8 text-center border-2 border-border">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No backtest results</h3>
            <p className="text-muted-foreground">Run a backtest to see results</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">ACCURACY</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {(parseFloat(latestBacktest.accuracy.toString()) * 100).toFixed(2)}%
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {latestBacktest.correctPredictions} / {latestBacktest.totalGames} games
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">PRECISION</p>
                <p className="text-3xl font-bold text-pink-600">
                  {latestBacktest.precision
                    ? (parseFloat(latestBacktest.precision.toString()) * 100).toFixed(2)
                    : "N/A"}
                  %
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">RECALL</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {latestBacktest.recall
                    ? (parseFloat(latestBacktest.recall.toString()) * 100).toFixed(2)
                    : "N/A"}
                  %
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">ROC AUC</p>
                <p className="text-3xl font-bold text-pink-600">
                  {latestBacktest.rocAuc
                    ? parseFloat(latestBacktest.rocAuc.toString()).toFixed(3)
                    : "N/A"}
                </p>
              </Card>
            </div>

            {/* Confusion Matrix */}
            {confusionData.length > 0 && (
              <Card className="p-6 border-2 border-border">
                <h3 className="font-bold text-lg mb-4">Confusion Matrix</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={confusionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                    />
                    <Bar dataKey="value" fill="var(--primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}

            {/* Calibration Curve */}
            {calibrationData.length > 0 && (
              <Card className="p-6 border-2 border-border">
                <h3 className="font-bold text-lg mb-4">Calibration Curve</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={calibrationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="bin" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="var(--primary)"
                      dot={{ fill: "var(--primary)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            )}

            {/* Model Comparison */}
            {modelComparisonData.length > 0 && (
              <Card className="p-6 border-2 border-border">
                <h3 className="font-bold text-lg mb-4">Model Comparison</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={modelComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="model" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                    />
                    <Bar dataKey="accuracy" fill="var(--primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}

            {/* Test Period Info */}
            <Card className="p-6 border-2 border-border">
              <h3 className="font-bold text-lg mb-4">Test Period</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Start Date</p>
                  <p className="font-mono text-sm">
                    {new Date(latestBacktest.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">End Date</p>
                  <p className="font-mono text-sm">
                    {new Date(latestBacktest.endDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Model Version</p>
                  <p className="font-mono text-sm">{latestBacktest.modelVersion}</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
