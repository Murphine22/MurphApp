import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Accounts from "./pages/Accounts";
import Transactions from "./pages/Transactions";
import Cards from "./pages/Cards";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import TwoFactorAuth from "./pages/TwoFactorAuth";
import AuditLogViewer from "./pages/AuditLogViewer";
import ScheduledPayments from "./pages/ScheduledPayments";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/accounts"} component={Accounts} />
      <Route path={"/accounts/:id"} component={Accounts} />
      <Route path={"/transactions"} component={Transactions} />
      <Route path={"/cards"} component={Cards} />
      <Route path={"/profile"} component={Profile} />
      <Route path={"/2fa"} component={TwoFactorAuth} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/audit-logs"} component={AuditLogViewer} />
      <Route path={"/scheduled-payments"} component={ScheduledPayments} />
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
        defaultTheme="dark"
        switchable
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
