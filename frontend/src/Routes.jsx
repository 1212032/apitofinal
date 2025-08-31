import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LiveResultsHub from './pages/live-results-hub';
import DeepStatisticsAnalytics from './pages/deep-statistics-analytics';
import HomepageSportsDataCommandCenter from './pages/homepage-sports-data-command-center';
import TeamsPlayersProfiles from './pages/teams-players-profiles';
import ExpertAnalysisPredictions from './pages/expert-analysis-predictions';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DeepStatisticsAnalytics />} />
        <Route path="/live-results-hub" element={<LiveResultsHub />} />
        <Route path="/deep-statistics-analytics" element={<DeepStatisticsAnalytics />} />
        <Route path="/homepage-sports-data-command-center" element={<HomepageSportsDataCommandCenter />} />
        <Route path="/teams-players-profiles" element={<TeamsPlayersProfiles />} />
        <Route path="/expert-analysis-predictions" element={<ExpertAnalysisPredictions />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
