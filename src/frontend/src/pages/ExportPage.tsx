import { useGetAllEntries } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileJson, FileText, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function ExportPage() {
  const { data: entries } = useGetAllEntries();

  const handleExportJSON = () => {
    if (!entries || entries.length === 0) {
      toast.error('エクスポートするエントリーがありません');
      return;
    }

    const dataStr = JSON.stringify(entries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `journal-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('JSONファイルをダウンロードしました');
  };

  const handleExportText = () => {
    if (!entries || entries.length === 0) {
      toast.error('エクスポートするエントリーがありません');
      return;
    }

    const textContent = entries
      .map((entry) => {
        const tags = entry.tags.length > 0 ? `\nタグ: ${entry.tags.join(', ')}` : '';
        return `${entry.title || '無題'}\n${'='.repeat(50)}\n${entry.content}${tags}\n\n`;
      })
      .join('\n');

    const dataBlob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `journal-export-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('テキストファイルをダウンロードしました');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-3">
          <Download className="w-8 h-8 text-primary animate-pulse" />
          エクスポート
        </h1>
        <p className="text-muted-foreground text-lg">日記データをバックアップ</p>
      </div>

      <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow-lg shadow-primary/20 hover:shadow-glow-xl hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
        <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
          <CardTitle className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            データのエクスポート
          </CardTitle>
          <CardDescription className="relative z-10">
            すべてのエントリーをファイルとしてダウンロードできます
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="p-6 glass-card rounded-xl border-2 border-primary/20 animate-in fade-in duration-500 delay-300">
            <p className="text-sm text-muted-foreground mb-2">
              現在のエントリー数: <span className="font-bold text-lg text-primary">{entries?.length || 0}件</span>
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="glass-card border-2 hover:border-chart-1/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-chart-1/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 delay-400 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-chart-1/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative z-10">
                <FileJson className="w-10 h-10 mb-3 text-chart-1 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                <CardTitle className="text-lg group-hover:text-chart-1 transition-colors duration-300">JSON形式</CardTitle>
                <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                  構造化されたデータ形式。他のアプリケーションでの利用に最適
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <Button
                  onClick={handleExportJSON}
                  disabled={!entries || entries.length === 0}
                  className="w-full bg-gradient-to-r from-chart-1 to-chart-1/80 hover:from-chart-1/90 hover:to-chart-1/70 shadow-glow shadow-chart-1/40 hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  JSONをダウンロード
                </Button>
              </CardContent>
            </Card>

            <Card className="glass-card border-2 hover:border-chart-2/40 transition-all duration-500 hover:shadow-glow-lg hover:shadow-chart-2/30 hover:scale-105 group animate-in fade-in slide-in-from-bottom-4 delay-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative z-10">
                <FileText className="w-10 h-10 mb-3 text-chart-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" />
                <CardTitle className="text-lg group-hover:text-chart-2 transition-colors duration-300">テキスト形式</CardTitle>
                <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                  読みやすいプレーンテキスト。印刷や閲覧に最適
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <Button
                  onClick={handleExportText}
                  disabled={!entries || entries.length === 0}
                  className="w-full bg-gradient-to-r from-chart-2 to-chart-2/80 hover:from-chart-2/90 hover:to-chart-2/70 shadow-glow shadow-chart-2/40 hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  テキストをダウンロード
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="p-6 glass-card rounded-xl border-2 border-accent/30 animate-in fade-in duration-500 delay-600">
            <h4 className="font-semibold mb-3 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              注意事項
            </h4>
            <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
              <li>エクスポートされたファイルは安全に保管してください</li>
              <li>定期的なバックアップをお勧めします</li>
              <li>JSON形式は再インポート機能で使用できます（将来実装予定）</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

