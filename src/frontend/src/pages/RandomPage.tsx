import { useState } from 'react';
import { useGetAllEntries } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shuffle, Sparkles } from 'lucide-react';
import type { JournalEntry } from '../backend';

export default function RandomPage() {
  const { data: entries, isLoading } = useGetAllEntries();
  const [randomEntry, setRandomEntry] = useState<JournalEntry | null>(null);

  const handleShuffle = () => {
    if (entries && entries.length > 0) {
      const randomIndex = Math.floor(Math.random() * entries.length);
      setRandomEntry(entries[randomIndex]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <Shuffle className="w-8 h-8 text-primary animate-pulse" />
          ランダム
        </h1>
        <p className="text-muted-foreground text-lg">過去のエントリーをランダムに表示</p>
      </div>

      <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            思い出を再発見
          </CardTitle>
          <CardDescription className="relative z-10">
            ボタンを押してランダムなエントリーを表示します
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <Button
            onClick={handleShuffle}
            disabled={isLoading || !entries || entries.length === 0}
            className="w-full h-14 text-lg bg-gradient-to-r from-primary via-chart-4 to-primary hover:from-primary/90 hover:via-chart-4/90 hover:to-primary/90 transition-all duration-500 shadow-glow-lg shadow-primary/40 hover:shadow-glow-xl hover:shadow-primary/60 hover:scale-105 group"
            size="lg"
          >
            <Shuffle className="w-6 h-6 mr-3 group-hover:rotate-180 transition-transform duration-500" />
            ランダムに表示
          </Button>

          {!entries || entries.length === 0 ? (
            <div className="text-center py-16 animate-in fade-in duration-500">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                <Shuffle className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground">まだエントリーがありません</p>
            </div>
          ) : randomEntry ? (
            <Card className="glass-card-strong border-2 border-primary/50 shadow-glow-lg shadow-primary/40 animate-in scale-in duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-chart-4/10 animate-pulse" />
              <CardHeader className="relative z-10">
                <CardTitle className="text-2xl bg-gradient-to-r from-primary to-chart-4 bg-clip-text text-transparent">{randomEntry.title || '無題'}</CardTitle>
                <CardDescription>エントリー #{randomEntry.id.toString()}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 relative z-10">
                <p className="text-base whitespace-pre-wrap leading-relaxed">
                  {randomEntry.content}
                </p>
                {randomEntry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-primary/20">
                    {randomEntry.tags.map((tag, index) => (
                      <Badge key={tag} variant="secondary" className="glass-card hover:bg-primary/20 hover:scale-110 transition-all duration-300 animate-in scale-in" style={{ animationDelay: `${index * 50}ms` }}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-primary/30 rounded-xl glass-card animate-in fade-in duration-500">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                <Shuffle className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground">
                ボタンを押してランダムなエントリーを表示
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

