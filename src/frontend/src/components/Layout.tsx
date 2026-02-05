import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';
import { useQueryClient } from '@tanstack/react-query';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import LanguageSelect from './LanguageSelect';
import { 
  Home, 
  PenSquare, 
  Calendar, 
  History, 
  Search, 
  Tags, 
  BarChart3, 
  Download, 
  Settings, 
  Shuffle,
  Menu,
  LogOut,
  Heart,
  Moon,
  Sun,
  Sparkles
} from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { clear } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { language } = useLanguage();
  const t = useTranslation(language);
  const { theme, setTheme } = useTheme();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: t.home, icon: Home },
    { path: '/write', label: t.write, icon: PenSquare },
    { path: '/calendar', label: t.calendar, icon: Calendar },
    { path: '/past', label: t.past, icon: History },
    { path: '/search', label: t.search, icon: Search },
    { path: '/tags', label: t.tags, icon: Tags },
    { path: '/stats', label: t.stats, icon: BarChart3 },
    { path: '/export', label: t.export, icon: Download },
    { path: '/random', label: t.random, icon: Shuffle },
    { path: '/settings', label: t.settings, icon: Settings },
  ];

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentPath === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 overflow-hidden ${
              isActive
                ? 'bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-primary-foreground shadow-glow shadow-primary/40'
                : 'hover:bg-gradient-to-r hover:from-accent hover:to-accent/60 hover:text-accent-foreground hover:shadow-lg'
            }`}
            onClick={() => mobile && setMobileMenuOpen(false)}
          >
            <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ${isActive ? 'opacity-50' : 'opacity-0 group-hover:opacity-100'}`} />
            <Icon className={`w-5 h-5 transition-all duration-300 relative z-10 ${isActive ? 'scale-110 drop-shadow-glow' : 'group-hover:scale-110'}`} />
            <span className="font-medium relative z-10">{item.label}</span>
            {isActive && (
              <Sparkles className="w-4 h-4 ml-auto animate-pulse relative z-10" />
            )}
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-chart-4/10 rounded-full blur-3xl float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b glass-card-strong shadow-lg">
        <div className="container flex h-16 items-center justify-between relative">
          <div className="flex items-center gap-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="hover:bg-accent/50 hover:scale-110 transition-all duration-300">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0 glass-card-strong border-r-2">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b bg-gradient-to-r from-primary/20 via-primary/10 to-transparent relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent animate-pulse" />
                    <h2 className="text-xl font-bold bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent relative z-10">
                      {t.appName}
                    </h2>
                    {userProfile && (
                      <p className="text-sm text-muted-foreground mt-1 relative z-10">{userProfile.name}</p>
                    )}
                  </div>
                  <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    <NavLinks mobile />
                  </nav>
                  <div className="p-4 border-t space-y-2 bg-gradient-to-t from-accent/10 to-transparent">
                    <div className="mb-2">
                      <LanguageSelect className="w-full" />
                    </div>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 hover:bg-accent hover:scale-105 transition-all duration-300"
                      onClick={toggleTheme}
                    >
                      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      {theme === 'dark' ? t.themeLight : t.themeDark}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 hover:bg-destructive/10 hover:text-destructive hover:scale-105 transition-all duration-300"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-4 h-4" />
                      {t.logout}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent animate-in fade-in">
              {t.appName}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {userProfile && (
              <span className="hidden sm:inline text-sm text-muted-foreground px-4 py-2 rounded-full glass-card shadow-sm hover:shadow-glow-sm hover:shadow-primary/20 transition-all duration-300">
                {userProfile.name}
              </span>
            )}
            <LanguageSelect />
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              className="hidden sm:flex hover:bg-accent/50 hover:scale-110 hover:rotate-12 transition-all duration-300"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout} 
              className="hidden sm:flex hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 hover:scale-105 transition-all duration-300 glass-card"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {t.logout}
            </Button>
          </div>
        </div>
      </header>

      <div className="container flex relative z-10">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex w-64 flex-col border-r min-h-[calc(100vh-4rem)] sticky top-16 glass-card shadow-lg">
          <nav className="flex-1 p-4 space-y-1">
            <NavLinks />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t py-6 mt-12 glass-card relative z-10">
        <div className="container text-center text-sm text-muted-foreground">
          © 2025. {t.builtWith} <Heart className="inline w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> {t.using}{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-primary transition-all duration-300 hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
