import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Games from "./pages/Games";
import Probabilities from "./pages/Probabilities";
import Divergence from "./pages/Divergence";
import Backtest from "./pages/Backtest";
import Pipeline from "./pages/Pipeline";
import Accuracy from "./pages/Accuracy";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"\t/"} component={Home} />
      <Route path={"/games"} component={Games} />
      <Route path={"/probabilities"} component={Probabilities} />
      <Route path={"/divergence"} component={Divergence} />
      <Route path={"/backtest"} component={Backtest} />
      <Route path={"/pipeline"} component={Pipeline} />
      <Route path={"/accuracy"} component={Accuracy} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
