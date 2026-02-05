import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Languages } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';

interface LanguageSelectProps {
  className?: string;
}

export default function LanguageSelect({ className = '' }: LanguageSelectProps) {
  const { language, setLanguage } = useLanguage();
  const t = useTranslation(language);

  return (
    <Select 
      value={language} 
      onValueChange={(value) => setLanguage(value as 'ja' | 'en' | 'es' | 'fr' | 'zh' | 'ko')}
    >
      <SelectTrigger className={`w-[140px] hover:bg-accent/50 hover:scale-105 transition-all duration-300 glass-card ${className}`}>
        <Languages className="w-4 h-4 mr-2" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="glass-card-strong">
        <SelectItem value="ja">{t.languageJa}</SelectItem>
        <SelectItem value="en">{t.languageEn}</SelectItem>
        <SelectItem value="es">{t.languageEs}</SelectItem>
        <SelectItem value="fr">{t.languageFr}</SelectItem>
        <SelectItem value="zh">{t.languageZh}</SelectItem>
        <SelectItem value="ko">{t.languageKo}</SelectItem>
      </SelectContent>
    </Select>
  );
}
