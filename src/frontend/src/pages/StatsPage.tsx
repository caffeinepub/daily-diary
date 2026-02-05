import { useGetAllEntries } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, FileText, Calendar, TrendingUp, Sparkles } from 'lucide-react';

export default function StatsPage() {
  const { data: entries, isLoading } = useGetAllEntries();

  const totalEntries = entries?.length || 0;
  const totalWords = entries?.reduce((sum, entry) => sum + entry.content.length, 0) || 0;
  const averageWords = totalEntries > 0 ? Math.round(totalWords / totalEntries) : 0;

  const tagCounts = entries?.reduce((acc, entry) => {
    entry.tags.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>) || {};

  const topTags = Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-primary animate-pulse" />
          統計
        </h1>
        <p className="text-muted-foreground text-lg">あなたの書く習慣を可視化</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: '総エントリー数', value: totalEntries, desc: '記録された思い出', icon: FileText, color: 'primary', delay: 200 },
          { title: '総文字数', value: totalWords.toLocaleString(), desc: '書いた文字', icon: BarChart3, color: 'chart-2', delay: 300 },
          { title: '平均文字数', value: averageWords, desc: '1エントリーあたり', icon: TrendingUp, color: 'chart-1', delay: 400 },
          { title: '使用タグ数', value: Object.keys(tagCounts).length, desc: '異なるタグ', icon: Calendar, color: 'chart-4', delay: 500 },
        ].map((stat) => (
          <Card key={stat.title} className={`glass-card border-2 hover:border-${stat.color}/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-${stat.color}/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 relative overflow-hidden`} style={{ animationDelay: `${stat.delay}ms` }}>
            <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 text-${stat.color} group-hover:scale-125 group-hover:rotate-12 transition-all duration-500`} />
            </CardHeader>
            <CardContent className="relative z-10">
              <div className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-2">{stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-600">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            よく使うタグ トップ5
          </CardTitle>
          <CardDescription className="relative z-10">最も頻繁に使用されているタグ</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {isLoading ? (
            <p className="text-muted-foreground text-center py-12">読み込み中...</p>
          ) : topTags.length === 0 ? (
            <div className="text-center py-16 animate-in fade-in duration-500">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                <BarChart3 className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground">まだタグが使用されていません</p>
            </div>
          ) : (
            <div className="space-y-6">
              {topTags.map(([tag, count], index) => (
                <div key={tag} className="flex items-center gap-4 group animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary to-chart-4 text-primary-foreground font-bold shadow-glow shadow-primary/40 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-lg group-hover:text-primary transition-colors duration-300">{tag}</span>
                      <span className="text-sm text-muted-foreground font-semibold">{count}回</span>
                    </div>
                    <div className="w-full glass-card rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary via-chart-4 to-primary h-3 rounded-full transition-all duration-1000 shadow-inner-glow shadow-primary/50"
                        style={{ width: `${(count / topTags[0][1]) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="glass-card-strong border-2 hover:border-chart-1/40 transition-all duration-500 shadow-glow shadow-chart-1/20 hover:shadow-glow-lg hover:shadow-chart-1/40 animate-in fade-in slide-in-from-bottom-4 delay-700">
        <CardHeader className="bg-gradient-to-r from-chart-1/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10">書く習慣</CardTitle>
          <CardDescription className="relative z-10">継続は力なり</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-6 glass-card rounded-xl border-2 border-primary/20 hover:border-primary/40 hover:shadow-glow hover:shadow-primary/30 hover:scale-105 transition-all duration-500 group">
              <span className="font-medium text-lg group-hover:text-primary transition-colors duration-300">継続日数</span>
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-4 bg-clip-text text-transparent">{totalEntries > 0 ? '継続中' : '0日'}</span>
            </div>
            <div className="flex justify-between items-center p-6 glass-card rounded-xl border-2 border-chart-2/20 hover:border-chart-2/40 hover:shadow-glow hover:shadow-chart-2/30 hover:scale-105 transition-all duration-500 group">
              <span className="font-medium text-lg group-hover:text-chart-2 transition-colors duration-300">今月のエントリー</span>
              <span className="text-3xl font-bold text-chart-2">{totalEntries}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

