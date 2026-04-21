import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function Accuracy() {
  const { isAuthenticated } = useAuth();
  const { data: history, isLoading } = trpc.accuracy.history.useQuery({ days: 30 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to view accuracy tracking.</p>
      </div>
    );
  }

  // Prepare data for visualization
  const chartData = history?.map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    daily: parseFloat(item.dailyAccuracy.toString()) * 100,
    rolling7d: item.rollingAccuracy7d
      ? parseFloat(item.rollingAccuracy7d.toString()) * 100
      : null,
    rolling30d: item.rollingAccuracy30d
      ? parseFloat(item.rollingAccuracy30d.toString()) * 100
      : null,
  }));

  // Calculate summary statistics
  const latestAccuracy = history?.[0];
  const avgAccuracy =
    history && history.length > 0
      ? (
          history.reduce((sum, item) => sum + parseFloat(item.dailyAccuracy.toString()), 0) /
          history.length
        ) * 100
      : 0;
  const totalGames = history?.reduce((sum, item) => sum + item.gamesCompleted, 0) || 0;
  const totalCorrect = history?.reduce((sum, item) => sum + item.correctPredictions, 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="text-sm text-muted-foreground hover:text-foreground mb-4">← Back</a>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Prediction Accuracy</h1>
          <p className="text-muted-foreground mt-2">
            30-day accuracy tracking with rolling averages
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !history || history.length === 0 ? (
          <Card className="p-8 text-center border-2 border-border">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No accuracy data</h3>
            <p className="text-muted-foreground">Accuracy tracking will appear here after predictions are made</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">TODAY'S ACCURACY</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {latestAccuracy
                    ? (parseFloat(latestAccuracy.dailyAccuracy.toString()) * 100).toFixed(2)
                    : "N/A"}
                  %
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {latestAccuracy?.correctPredictions} / {latestAccuracy?.gamesCompleted} games
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">7-DAY AVERAGE</p>
                <p className="text-3xl font-bold text-pink-600">
                  {latestAccuracy?.rollingAccuracy7d
                    ? (parseFloat(latestAccuracy.rollingAccuracy7d.toString()) * 100).toFixed(2)
                    : "N/A"}
                  %
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">30-DAY AVERAGE</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {latestAccuracy?.rollingAccuracy30d
                    ? (parseFloat(latestAccuracy.rollingAccuracy30d.toString()) * 100).toFixed(2)
                    : avgAccuracy.toFixed(2)}
                  %
                </p>
              </Card>

              <Card className="p-6 border-2 border-border wireframe-box">
                <p className="text-xs text-muted-foreground mb-2">TOTAL PREDICTIONS</p>
                <p className="text-3xl font-bold text-pink-600">{totalGames}</p>
                <p className="text-xs text-muted-foreground mt-2">{totalCorrect} correct</p>
              </Card>
            </div>

            {/* Accuracy Trend Chart */}
            {chartData && chartData.length > 0 && (
              <Card className="p-6 border-2 border-border">
                <h3 className="font-bold text-lg mb-4">Accuracy Trend</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                      dataKey="date"
                      stroke="var(--muted-foreground)"
                      style={{ fontSize: "12px" }}
                    />
                    <YAxis stroke="var(--muted-foreground)" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                      formatter={(value) => (typeof value === "number" ? value.toFixed(2) + "%" : value)}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="daily"
                      stroke="var(--primary)"
                      name="Daily Accuracy"
                      dot={{ fill: "var(--primary)", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rolling7d"
                      stroke="var(--accent)"
                      name="7-Day Average"
                      strokeDasharray="5 5"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="rolling30d"
                      stroke="var(--muted-foreground)"
                      name="30-Day Average"
                      strokeDasharray="10 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            )}

            {/* Daily Breakdown */}
            {chartData && chartData.length > 0 && (
              <Card className="p-6 border-2 border-border">
                <h3 className="font-bold text-lg mb-4">Daily Breakdown</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                      dataKey="date"
                      stroke="var(--muted-foreground)"
                      style={{ fontSize: "12px" }}
                    />
                    <YAxis stroke="var(--muted-foreground)" domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        border: "1px solid var(--border)",
                      }}
                      formatter={(value) => (typeof value === "number" ? value.toFixed(2) + "%" : value)}
                    />
                    <Bar dataKey="daily" fill="var(--primary)" name="Daily Accuracy" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            )}

            {/* Detailed Table */}
            <Card className="p-6 border-2 border-border">
              <h3 className="font-bold text-lg mb-4">Detailed History</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        Date
                      </th>
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        Games
                      </th>
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        Correct
                      </th>
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        Daily
                      </th>
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        7-Day
                      </th>
                      <th className="text-left py-2 px-2 text-xs font-semibold text-muted-foreground">
                        30-Day
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {history?.map((item) => (
                      <tr key={item.id} className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-2 font-mono text-xs">
                          {new Date(item.date).toLocaleDateString()}
                        </td>
                        <td className="py-2 px-2 font-mono text-xs">{item.gamesCompleted}</td>
                        <td className="py-2 px-2 font-mono text-xs">{item.correctPredictions}</td>
                        <td className="py-2 px-2 font-mono text-xs font-bold text-cyan-600">
                          {(parseFloat(item.dailyAccuracy.toString()) * 100).toFixed(2)}%
                        </td>
                        <td className="py-2 px-2 font-mono text-xs font-bold text-pink-600">
                          {item.rollingAccuracy7d
                            ? (parseFloat(item.rollingAccuracy7d.toString()) * 100).toFixed(2)
                            : "—"}
                          %
                        </td>
                        <td className="py-2 px-2 font-mono text-xs font-bold text-cyan-600">
                          {item.rollingAccuracy30d
                            ? (parseFloat(item.rollingAccuracy30d.toString()) * 100).toFixed(2)
                            : "—"}
                          %
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
