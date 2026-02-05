import { useState } from 'react';
import { useCreateEntry, useGetTags } from '../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Sparkles } from 'lucide-react';

export default function WritePage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const { data: existingTags } = useGetTags();
  const createEntry = useCreateEntry();

  const handleAddTag = () => {
    const tags = newTag.split(',').map(tag => tag.trim()).filter(tag => tag);
    const uniqueTags = tags.filter(tag => !selectedTags.includes(tag));
    if (uniqueTags.length > 0) {
      setSelectedTags([...selectedTags, ...uniqueTags]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    await createEntry.mutateAsync({
      title: title.trim() || (language === 'ja' ? '無題' : 'Untitled'),
      content: content.trim(),
      tags: selectedTags,
    });

    setTitle('');
    setContent('');
    setSelectedTags([]);
    navigate({ to: '/' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          {t.writeTitle}
        </h1>
        <p className="text-muted-foreground text-lg">{t.writeDescription}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
          <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            <CardTitle className="relative z-10">{language === 'ja' ? 'エントリーを書く' : 'Write Entry'}</CardTitle>
            <CardDescription className="relative z-10">{language === 'ja' ? 'タイトルと内容を入力してください' : 'Enter title and content'}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="space-y-2 animate-in fade-in duration-500 delay-300">
              <Label htmlFor="title" className="text-base font-semibold">{language === 'ja' ? 'タイトル（任意）' : 'Title (Optional)'}</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.entryTitlePlaceholder}
                className="glass-card border-2 focus:border-primary/50 focus:shadow-glow focus:shadow-primary/30 transition-all duration-300"
              />
            </div>

            <div className="space-y-2 animate-in fade-in duration-500 delay-400">
              <Label htmlFor="content" className="text-base font-semibold">{language === 'ja' ? '内容 *' : 'Content *'}</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={language === 'ja' ? '今日はどんな一日でしたか？' : 'How was your day?'}
                rows={12}
                required
                className="resize-none glass-card border-2 focus:border-primary/50 focus:shadow-glow focus:shadow-primary/30 transition-all duration-300"
              />
            </div>

            <div className="space-y-3 animate-in fade-in duration-500 delay-500">
              <Label className="text-base font-semibold">{t.entryTags}</Label>
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder={t.addTag}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  className="glass-card border-2 focus:border-primary/50 focus:shadow-glow focus:shadow-primary/30 transition-all duration-300"
                />
                <Button type="button" onClick={handleAddTag} variant="outline" className="glass-card hover:bg-primary/10 hover:border-primary/50 hover:scale-110 transition-all duration-300">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                {language === 'ja' ? 'カンマ区切りで複数のタグを入力できます' : 'You can enter multiple tags separated by commas'}
              </p>
              {selectedTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4 p-4 glass-card rounded-lg border-2 border-primary/20">
                  {selectedTags.map((tag, index) => (
                    <Badge key={tag} variant="secondary" className="gap-1 glass-card hover:bg-primary/20 hover:scale-110 transition-all duration-300 animate-in scale-in" style={{ animationDelay: `${index * 50}ms` }}>
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-1 hover:text-destructive transition-colors duration-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              {existingTags && existingTags.length > 0 && (
                <div className="mt-4 p-4 glass-card rounded-lg border-2 border-accent/30">
                  <p className="text-sm text-muted-foreground mb-3 font-medium">{language === 'ja' ? '既存のタグ:' : 'Existing tags:'}</p>
                  <div className="flex flex-wrap gap-2">
                    {existingTags.map((tag, index) => (
                      <Badge
                        key={tag.name}
                        variant="outline"
                        className="cursor-pointer glass-card hover:bg-accent hover:scale-110 transition-all duration-300 animate-in fade-in"
                        style={{ animationDelay: `${index * 30}ms` }}
                        onClick={() => {
                          if (!selectedTags.includes(tag.name)) {
                            setSelectedTags([...selectedTags, tag.name]);
                          }
                        }}
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-6 animate-in fade-in duration-500 delay-600">
              <Button 
                type="submit" 
                disabled={createEntry.isPending || !content.trim()} 
                className="flex-1 bg-gradient-to-r from-primary via-chart-4 to-primary hover:from-primary/90 hover:via-chart-4/90 hover:to-primary/90 transition-all duration-500 shadow-glow shadow-primary/40 hover:shadow-glow-lg hover:shadow-primary/60 hover:scale-105"
              >
                {createEntry.isPending ? (language === 'ja' ? '保存中...' : 'Saving...') : (language === 'ja' ? 'エントリーを保存' : 'Save Entry')}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate({ to: '/' })}
                className="glass-card hover:bg-accent hover:scale-105 transition-all duration-300"
              >
                {t.cancel}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

