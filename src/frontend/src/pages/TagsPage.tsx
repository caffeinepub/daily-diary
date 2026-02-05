import { useGetTags, useGetAllEntries, useCreateTag, useDeleteTag } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Tag as TagIcon, Sparkles } from 'lucide-react';
import { useState } from 'react';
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

export default function TagsPage() {
  const [newTagName, setNewTagName] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const { data: tags, isLoading: tagsLoading } = useGetTags();
  const { data: entries } = useGetAllEntries();
  const createTag = useCreateTag();
  const deleteTag = useDeleteTag();

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagName.trim()) {
      await createTag.mutateAsync(newTagName.trim());
      setNewTagName('');
    }
  };

  const handleDeleteTag = async (tagName: string) => {
    await deleteTag.mutateAsync(tagName);
    if (selectedTag === tagName) {
      setSelectedTag(null);
    }
  };

  const entriesWithSelectedTag = selectedTag
    ? entries?.filter((entry) => entry.tags.includes(selectedTag))
    : [];

  const getTagCount = (tagName: string) => {
    return entries?.filter((entry) => entry.tags.includes(tagName)).length || 0;
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <TagIcon className="w-8 h-8 text-primary animate-pulse" />
          タグ管理
        </h1>
        <p className="text-muted-foreground text-lg">タグを作成・管理してエントリーを整理</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
          <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            <CardTitle className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              タグ一覧
            </CardTitle>
            <CardDescription className="relative z-10">
              {tags && tags.length > 0 ? `全${tags.length}個のタグ` : 'タグがありません'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <form onSubmit={handleCreateTag} className="flex gap-2 animate-in fade-in duration-500 delay-300">
              <Input
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="新しいタグ名"
                className="glass-card border-2 focus:border-primary/50 focus:shadow-glow focus:shadow-primary/30 transition-all duration-300"
              />
              <Button type="submit" disabled={createTag.isPending || !newTagName.trim()} className="bg-gradient-to-r from-primary to-chart-4 hover:from-primary/90 hover:to-chart-4/90 shadow-glow shadow-primary/40 hover:scale-110 transition-all duration-300">
                <Plus className="w-4 h-4" />
              </Button>
            </form>

            <Separator className="bg-gradient-to-r from-transparent via-border to-transparent" />

            <ScrollArea className="h-[400px] pr-4">
              {tagsLoading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full glass-card" />
                  ))}
                </div>
              ) : tags && tags.length === 0 ? (
                <div className="text-center py-16 animate-in fade-in duration-500">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                    <TagIcon className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-muted-foreground">まだタグがありません</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {tags?.map((tag, index) => (
                    <div
                      key={tag.name}
                      className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4 ${
                        selectedTag === tag.name 
                          ? 'glass-card-strong border-primary/50 shadow-glow shadow-primary/40 scale-105' 
                          : 'glass-card hover:glass-card-strong hover:border-primary/30 hover:shadow-glow hover:shadow-primary/20 hover:scale-105'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                      onClick={() => setSelectedTag(tag.name)}
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="glass-card group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">{tag.name}</Badge>
                        <span className="text-sm text-muted-foreground font-semibold">
                          {getTagCount(tag.name)}件
                        </span>
                      </div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10 hover:scale-125 transition-all duration-300">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="glass-card-strong border-2 border-destructive/30">
                          <AlertDialogHeader>
                            <AlertDialogTitle>タグを削除しますか？</AlertDialogTitle>
                            <AlertDialogDescription>
                              この操作は取り消せません。タグは完全に削除されます。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="glass-card hover:scale-105 transition-all duration-300">キャンセル</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteTag(tag.name)}
                              className="bg-gradient-to-r from-destructive to-destructive/80 text-destructive-foreground hover:from-destructive/90 hover:to-destructive/70 shadow-glow shadow-destructive/40 hover:scale-105 transition-all duration-300"
                            >
                              削除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="glass-card-strong border-2 hover:border-chart-2/40 transition-all duration-500 shadow-glow-lg shadow-chart-2/20 hover:shadow-glow-xl hover:shadow-chart-2/40 animate-in fade-in slide-in-from-bottom-4 delay-400">
          <CardHeader className="bg-gradient-to-r from-chart-2/10 via-chart-4/5 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            <CardTitle className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-chart-2 animate-pulse" />
              {selectedTag ? `"${selectedTag}" のエントリー` : 'タグを選択'}
            </CardTitle>
            <CardDescription className="relative z-10">
              {selectedTag
                ? `${entriesWithSelectedTag?.length || 0}件のエントリー`
                : 'タグをクリックしてエントリーを表示'}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ScrollArea className="h-[400px] pr-4">
              {!selectedTag ? (
                <div className="text-center py-16 animate-in fade-in duration-500">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-chart-2/30 via-chart-4/20 to-chart-2/10 flex items-center justify-center shadow-glow shadow-chart-2/30 animate-float">
                    <TagIcon className="w-10 h-10 text-chart-2" />
                  </div>
                  <p className="text-muted-foreground">左側からタグを選択してください</p>
                </div>
              ) : entriesWithSelectedTag && entriesWithSelectedTag.length === 0 ? (
                <div className="text-center py-16 animate-in fade-in duration-500">
                  <p className="text-muted-foreground">このタグのエントリーはありません</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {entriesWithSelectedTag?.map((entry, index) => (
                    <div 
                      key={entry.id.toString()} 
                      className="border-l-4 border-chart-2 pl-6 py-4 rounded-r-xl glass-card hover:glass-card-strong transition-all duration-500 hover:shadow-glow hover:shadow-chart-2/30 hover:scale-[1.02] group animate-in fade-in slide-in-from-bottom-4"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <h3 className="font-semibold mb-2 text-lg group-hover:text-chart-2 transition-colors duration-300">{entry.title || '無題'}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {entry.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

