import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from './hooks/useLanguage';
import { Toaster } from '@/components/ui/sonner';
import Layout from './components/Layout';
import ProfileSetupDialog from './components/ProfileSetupDialog';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import WritePage from './pages/WritePage';
import CalendarPage from './pages/CalendarPage';
import PastPage from './pages/PastPage';
import SearchPage from './pages/SearchPage';
import TagsPage from './pages/TagsPage';
import StatsPage from './pages/StatsPage';
import ExportPage from './pages/ExportPage';
import SettingsPage from './pages/SettingsPage';
import RandomPage from './pages/RandomPage';

function RootComponent() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <>
      <Layout>
        <Outlet />
      </Layout>
      {showProfileSetup && <ProfileSetupDialog />}
    </>
  );
}

const rootRoute = createRootRoute({
  component: RootComponent,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const writeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/write',
  component: WritePage,
});

const calendarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/calendar',
  component: CalendarPage,
});

const pastRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/past',
  component: PastPage,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/search',
  component: SearchPage,
});

const tagsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tags',
  component: TagsPage,
});

const statsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/stats',
  component: StatsPage,
});

const exportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/export',
  component: ExportPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage,
});

const randomRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/random',
  component: RandomPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  writeRoute,
  calendarRoute,
  pastRoute,
  searchRoute,
  tagsRoute,
  statsRoute,
  exportRoute,
  settingsRoute,
  randomRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LanguageProvider>
        <RouterProvider router={router} />
        <Toaster />
      </LanguageProvider>
    </ThemeProvider>
  );
}
