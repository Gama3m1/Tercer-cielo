import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Radio from "./pages/Radio";
import LiveStream from "./pages/LiveStream";
import Videos from "./pages/Videos";
import VideoDetail from "./pages/VideoDetail";
import DashboardLayout from "./components/DashboardLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageVideos from "./pages/admin/ManageVideos";
import ManageCategories from "./pages/admin/ManageCategories";
import ManageRadio from "./pages/admin/ManageRadio";
import ManageLiveStreams from "./pages/admin/ManageLiveStreams";
import AboutUs from "./pages/AboutUs";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/radio" component={Radio} />
      <Route path="/en-vivo" component={LiveStream} />
      <Route path="/videos" component={Videos} />
      <Route path="/videos/:id" component={VideoDetail} />
      <Route path="/quienes-somos" component={AboutUs} />
      
      {/* Admin Routes */}
      <Route path="/admin">
        <DashboardLayout>
          <AdminDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/admin/videos">
        <DashboardLayout>
          <ManageVideos />
        </DashboardLayout>
      </Route>
      <Route path="/admin/categories">
        <DashboardLayout>
          <ManageCategories />
        </DashboardLayout>
      </Route>
      <Route path="/admin/radio">
        <DashboardLayout>
          <ManageRadio />
        </DashboardLayout>
      </Route>
      <Route path="/admin/live-streams">
        <DashboardLayout>
          <ManageLiveStreams />
        </DashboardLayout>
      </Route>
      
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
