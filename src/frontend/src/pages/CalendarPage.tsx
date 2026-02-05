import { useState, useMemo } from 'react';
import { useGetAllEntries } from '../hooks/useQueries';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CalendarDays, Sparkles } from 'lucide-react';
import { ja } from 'date-fns/locale';

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const { data: entries, isLoading } = useGetAllEntries();
  const { language } = useLanguage();
  const t = useTranslation(language);

  const entriesOnSelectedDate = entries?.filter(() => true) || [];

  // Get locale string for date formatting
  const getLocale = (lang: string): string => {
    switch (lang) {
      case 'ja': return 'ja-JP';
      case 'es': return 'es-ES';
      case 'fr': return 'fr-FR';
      case 'zh': return 'zh-CN';
      case 'ko': return 'ko-KR';
      default: return 'en-US';
    }
  };

  // Format today's date
  const todayFormatted = useMemo(() => {
    const today = new Date();
    return new Intl.DateTimeFormat(getLocale(language), {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(today);
  }, [language]);

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="animate-in scale-in duration-500">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-chart-4 to-primary bg-clip-text text-transparent drop-shadow-lg flex items-center gap-2">
          <CalendarDays className="w-6 h-6 md:w-8 md:h-8 text-primary animate-pulse" />
          {t.calendar}
        </h1>
        <p className="text-muted-foreground">{language === 'ja' ? '日付でエントリーを振り返る' : 'Review entries by date'}</p>
      </div>

      <div className="space-y-4">
        <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow shadow-primary/20 hover:shadow-glow-lg hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-100">
          <CardHeader className="bg-gradient-to-r from-primary/10 via-chart-4/5 to-transparent relative overflow-hidden pb-3">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="text-lg">{language === 'ja' ? '日付を選択' : 'Select Date'}</CardTitle>
                  <CardDescription className="text-sm">{language === 'ja' ? 'エントリーがある日を確認できます' : 'View days with entries'}</CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Badge variant="secondary" className="text-sm font-medium px-3 py-1.5 glass-card">
                  {t.today}: {todayFormatted}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center p-4 md:p-6">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              locale={language === 'ja' ? ja : undefined}
              className="rounded-xl border-2 border-primary/20 md:scale-110 origin-center glass-card shadow-glow shadow-primary/20 hover:shadow-glow-lg hover:shadow-primary/40 transition-all duration-500"
              classNames={{
                months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                month: "space-y-4",
                caption: "flex justify-center pt-1 relative items-center",
                caption_label: "text-base font-medium",
                nav: "space-x-1 flex items-center",
                nav_button: "h-8 w-8 bg-transparent p-0 opacity-50 hover:opacity-100 hover:scale-125 transition-all duration-300",
                nav_button_previous: "absolute left-1",
                nav_button_next: "absolute right-1",
                table: "w-full border-collapse space-y-1",
                head_row: "flex",
                head_cell: "text-muted-foreground rounded-md w-10 font-normal text-[0.9rem]",
                row: "flex w-full mt-2",
                cell: "h-10 w-10 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                day: "h-10 w-10 p-0 font-normal aria-selected:opacity-100 hover:bg-accent hover:text-accent-foreground rounded-md hover:scale-110 transition-all duration-300",
                day_range_end: "day-range-end",
                day_selected: "bg-gradient-to-br from-primary to-chart-4 text-primary-foreground hover:from-primary/90 hover:to-chart-4/90 focus:from-primary focus:to-chart-4 shadow-glow shadow-primary/40",
                day_today: "bg-accent text-accent-foreground font-bold ring-2 ring-primary/50 ring-offset-2 ring-offset-background",
                day_outside: "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
                day_disabled: "text-muted-foreground opacity-50",
                day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
                day_hidden: "invisible",
              }}
            />
          </CardContent>
        </Card>

        <Card className="glass-card-strong border-2 hover:border-primary/40 transition-all duration-500 shadow-glow shadow-primary/20 hover:shadow-glow-lg hover:shadow-primary/40 animate-in fade-in slide-in-from-bottom-4 delay-200">
          <CardHeader className="bg-gradient-to-r from-chart-2/10 via-chart-4/5 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
            <CardTitle className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-chart-2 animate-pulse" />
              {selectedDate ? selectedDate.toLocaleDateString(getLocale(language)) : (language === 'ja' ? '日付を選択' : 'Select a date')}
            </CardTitle>
            <CardDescription className="relative z-10">
              {entriesOnSelectedDate.length > 0
                ? language === 'ja' ? `${entriesOnSelectedDate.length}件のエントリー` : `${entriesOnSelectedDate.length} entries`
                : language === 'ja' ? 'エントリーがありません' : 'No entries'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-4">
              {isLoading ? (
                <p className="text-muted-foreground text-center py-12">{t.loading}</p>
              ) : entriesOnSelectedDate.length === 0 ? (
                <div className="text-center py-16 animate-in fade-in duration-500">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 via-chart-4/20 to-primary/10 flex items-center justify-center shadow-glow shadow-primary/30 animate-float">
                    <CalendarDays className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-muted-foreground">{language === 'ja' ? 'この日のエントリーはありません' : 'No entries for this date'}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {entriesOnSelectedDate.map((entry, index) => (
                    <div 
                      key={entry.id.toString()} 
                      className="border-l-4 border-primary pl-6 py-4 rounded-r-xl glass-card hover:glass-card-strong transition-all duration-500 hover:shadow-glow hover:shadow-primary/30 hover:scale-[1.02] group animate-in fade-in slide-in-from-bottom-4"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <h3 className="font-semibold mb-2 text-lg group-hover:text-primary transition-colors duration-300">{entry.title || (language === 'ja' ? '無題' : 'Untitled')}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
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
    </div>
  );
}
