import { useState } from 'react';
import { useSearchEntries } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Sparkles } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const { data: results, isLoading } = useSearchEntries(query);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <Search className="w-8 h-8 text-primary animate-pulse" />
          検索
        </h1>
        <p className="text-muted-foreground text-lg">エントリーを検索する</p>
      </div>

      <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            エントリーを検索
          </CardTitle>
          <CardDescription className="relative z-10">タイトルや内容からエントリーを探します</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="relative animate-in fade-in duration-500 delay-300">
            <Search className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワードを入力..."
              className="pl-12 h-14 text-lg glass-card border-2 focus:border-primary/50 focus:shadow-glow focus:shadow-primary/30 transition-all duration-300"
            />
          </div>

          <ScrollArea className="h-[500px] pr-4">
            {query.length === 0 ? (
              <div className="text-center py-16 animate-in fade-in duration-500">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                  <Search className="w-10 h-10 text-primary" />
                </div>
                <p className="text-muted-foreground">キーワードを入力して検索してください</p>
              </div>
            ) : isLoading ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                <p className="text-muted-foreground">検索中...</p>
              </div>
            ) : results && results.length === 0 ? (
              <div className="text-center py-16 animate-in fade-in duration-500">
                <p className="text-muted-foreground">検索結果が見つかりませんでした</p>
              </div>
            ) : (
              <div className="space-y-4">
                {results?.map((entry, index) => (
                  <div 
                    key={entry.id.toString()} 
                    className="p-6 border-2 rounded-xl glass-card hover:glass-card-strong hover:border-primary/40 transition-all duration-500 hover:shadow-glow hover:shadow-primary/30 hover:scale-[1.02] group animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <h3 className="font-semibold text-xl mb-3 group-hover:text-primary transition-colors duration-300">{entry.title || '無題'}</h3>
                    <p className="text-sm text-muted-foreground mb-4 whitespace-pre-wrap line-clamp-3 leading-relaxed">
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
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}

