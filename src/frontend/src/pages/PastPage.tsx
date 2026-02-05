import { useGetAllEntries, useDeleteEntry } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, History, Sparkles } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function PastPage() {
  const { data: entries, isLoading } = useGetAllEntries();
  const deleteEntry = useDeleteEntry();

  const sortedEntries = entries?.slice().sort((a, b) => Number(b.id) - Number(a.id)) || [];

  const handleDelete = async (entryId: bigint) => {
    await deleteEntry.mutateAsync(entryId);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <History className="w-8 h-8 text-primary animate-pulse" />
          過去のエントリー
        </h1>
        <p className="text-muted-foreground text-lg">すべてのエントリーを時系列で表示</p>
      </div>

      <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            エントリー一覧
          </CardTitle>
          <CardDescription className="relative z-10">
            {sortedEntries.length > 0 ? `全${sortedEntries.length}件` : 'エントリーがありません'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="space-y-2 p-4 border rounded-lg glass-card">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))}
              </div>
            ) : sortedEntries.length === 0 ? (
              <div className="text-center py-16 animate-in fade-in duration-500">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                  <History className="w-10 h-10 text-primary" />
                </div>
                <p className="text-muted-foreground">まだエントリーがありません</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedEntries.map((entry, index) => (
                  <div 
                    key={entry.id.toString()} 
                    className="p-6 border-2 rounded-xl glass-card hover:glass-card-strong hover:border-primary/40 transition-all duration-500 hover:shadow-glow hover:shadow-primary/30 hover:scale-[1.02] group animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-xl group-hover:text-primary transition-colors duration-300">{entry.title || '無題'}</h3>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10 hover:scale-125 transition-all duration-300">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="glass-card-strong border-2 border-destructive/30">
                          <AlertDialogHeader>
                            <AlertDialogTitle>エントリーを削除しますか？</AlertDialogTitle>
                            <AlertDialogDescription>
                              この操作は取り消せません。エントリーは完全に削除されます。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="glass-card hover:scale-105 transition-all duration-300">キャンセル</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(entry.id)}
                              className="bg-gradient-to-r from-destructive to-destructive/80 text-destructive-foreground hover:from-destructive/90 hover:to-destructive/70 shadow-glow shadow-destructive/40 hover:scale-105 transition-all duration-300"
                            >
                              削除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 whitespace-pre-wrap leading-relaxed">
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

