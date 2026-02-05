import { useGetAllEntries } from '../hooks/useQueries';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from '@tanstack/react-router';
import { PenSquare, Calendar, TrendingUp, FileText, Search, Sparkles } from 'lucide-react';

export default function HomePage() {
  const { data: entries, isLoading } = useGetAllEntries();
  const { language } = useLanguage();
  const t = useTranslation(language);

  const recentEntries = entries?.slice().sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 5) || [];
  const totalEntries = entries?.length || 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg">
          {t.home}
        </h1>
        <p className="text-muted-foreground text-lg">{t.homeWelcome}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="glass-card border-2 hover:border-primary/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-primary/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 delay-100 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium">{t.totalEntries}</CardTitle>
            <FileText className="h-6 w-6 text-primary group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-chart-4 bg-clip-text text-transparent">
              {totalEntries}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{t.totalEntriesDescription}</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-2 hover:border-chart-2/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-chart-2/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 delay-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium">{t.thisMonth}</CardTitle>
            <Calendar className="h-6 w-6 text-chart-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-bold text-chart-2">
              {entries?.filter(() => true).length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{t.thisMonthDescription}</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-2 hover:border-chart-1/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-chart-1/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 delay-300 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-chart-1/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium">{t.keepWriting}</CardTitle>
            <TrendingUp className="h-6 w-6 text-chart-1 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
          </CardHeader>
          <CardContent className="relative z-10">
            <Link to="/write">
              <Button className="w-full mt-2 bg-gradient-to-r from-primary via-chart-4 to-primary hover:from-primary/90 hover:via-chart-4/90 hover:to-primary/90 transition-all duration-500 shadow-glow shadow-primary/40 hover:shadow-glow-lg hover:shadow-primary/60 hover:scale-105">
                <PenSquare className="w-4 h-4 mr-2" />
                {t.newEntry}
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Entries */}
      <Card className="glass-card border-2 hover:border-primary/30 transition-all duration-500 shadow-glow shadow-primary/20 hover:shadow-glow-lg hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-400">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="flex items-center gap-2 relative z-10">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            {t.recentEntries}
          </CardTitle>
          <CardDescription className="relative z-10">{t.recentEntriesDescription}</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : recentEntries.length === 0 ? (
            <div className="text-center py-16 animate-in fade-in duration-500">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                <PenSquare className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground mb-6 text-lg">{t.noEntries}</p>
              <Link to="/write">
                <Button className="bg-gradient-to-r from-primary via-chart-4 to-primary hover:from-primary/90 hover:via-chart-4/90 hover:to-primary/90 transition-all duration-500 shadow-glow shadow-primary/40 hover:shadow-glow-lg hover:shadow-primary/60 hover:scale-110">
                  <PenSquare className="w-4 h-4 mr-2" />
                  {t.writeFirstEntry}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentEntries.map((entry, index) => (
                <div 
                  key={entry.id.toString()} 
                  className="border-l-4 border-primary pl-6 py-4 rounded-r-xl glass-card hover:glass-card-strong transition-all duration-500 hover:shadow-glow hover:shadow-primary/30 hover:scale-[1.02] group animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-chart-4 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <h3 className="font-semibold mb-2 text-lg group-hover:text-primary transition-colors duration-300">{entry.title || t.entryTitle}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {entry.content}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs glass-card hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { to: '/calendar', icon: Calendar, title: t.calendar, desc: t.viewByDate, delay: 500 },
          { to: '/search', icon: Search, title: t.search, desc: t.findEntries, delay: 600 },
          { to: '/stats', icon: TrendingUp, title: t.stats, desc: t.checkHabits, delay: 700 },
          { to: '/random', icon: Sparkles, title: t.random, desc: t.rediscover, delay: 800 },
        ].map((action) => (
          <Link key={action.to} to={action.to}>
            <Card className="glass-card hover:glass-card-strong transition-all duration-500 cursor-pointer border-2 hover:border-primary/40 hover:shadow-glow-lg hover:shadow-primary/30 hover:scale-110 group animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden" style={{ animationDelay: `${action.delay}ms` }}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative z-10">
                <action.icon className="w-12 h-12 mb-3 text-primary group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-glow" />
                <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">{action.title}</CardTitle>
                <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">{action.desc}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

