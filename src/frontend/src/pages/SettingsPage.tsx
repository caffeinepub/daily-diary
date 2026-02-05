import { useState, useEffect } from 'react';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation, Language } from '../lib/i18n';
import { useTheme } from 'next-themes';
import { LanguagePreference } from '../backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { User, Bell, Globe, Palette, Moon, Sun, Monitor } from 'lucide-react';

function frontendLanguageToBackend(lang: Language): LanguagePreference {
  switch (lang) {
    case 'ja':
      return LanguagePreference.japanese;
    case 'en':
      return LanguagePreference.english;
    case 'es':
      return LanguagePreference.spanish;
    case 'fr':
      return LanguagePreference.french;
    case 'zh':
      return LanguagePreference.chinese;
    case 'ko':
      return LanguagePreference.korean;
    default:
      return LanguagePreference.english;
  }
}

function backendLanguageToFrontend(backendLang: LanguagePreference): Language {
  switch (backendLang) {
    case LanguagePreference.japanese:
      return 'ja';
    case LanguagePreference.english:
      return 'en';
    case LanguagePreference.spanish:
      return 'es';
    case LanguagePreference.french:
      return 'fr';
    case LanguagePreference.chinese:
      return 'zh';
    case LanguagePreference.korean:
      return 'ko';
    default:
      return 'en';
  }
}

export default function SettingsPage() {
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const { language, setLanguage } = useLanguage();
  const t = useTranslation(language);
  const { theme, setTheme } = useTheme();

  const [name, setName] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(language);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name);
      setSelectedLanguage(backendLanguageToFrontend(userProfile.language));
      setNotificationsEnabled(userProfile.notificationsEnabled);
    }
  }, [userProfile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLanguage(selectedLanguage);
    saveProfile.mutate({
      name: name.trim(),
      language: frontendLanguageToBackend(selectedLanguage),
      theme: theme || 'system',
      notificationsEnabled,
    });
  };

  const hasChanges =
    userProfile &&
    (name !== userProfile.name ||
      selectedLanguage !== backendLanguageToFrontend(userProfile.language) ||
      notificationsEnabled !== userProfile.notificationsEnabled);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          {t.settingsTitle}
        </h1>
        <p className="text-muted-foreground">{t.settingsDescription}</p>
      </div>

      <form onSubmit={handleSave}>
        <Card className="border-2 hover:border-primary/20 transition-all duration-300 shadow-lg hover:shadow-xl">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              {t.profileSettings}
            </CardTitle>
            <CardDescription>{t.profileSettingsDescription}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {t.yourName}
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                disabled={isLoading}
                className="transition-all focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="language" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                {t.language}
              </Label>
              <Select value={selectedLanguage} onValueChange={(value) => setSelectedLanguage(value as Language)}>
                <SelectTrigger id="language" className="transition-all focus:ring-2 focus:ring-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ja">{t.languageJa}</SelectItem>
                  <SelectItem value="en">{t.languageEn}</SelectItem>
                  <SelectItem value="es">{t.languageEs}</SelectItem>
                  <SelectItem value="fr">{t.languageFr}</SelectItem>
                  <SelectItem value="zh">{t.languageZh}</SelectItem>
                  <SelectItem value="ko">{t.languageKo}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                {t.theme}
              </Label>
              <p className="text-sm text-muted-foreground mb-3">{t.themeDescription}</p>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  type="button"
                  variant={theme === 'light' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto py-3 transition-all"
                  onClick={() => setTheme('light')}
                >
                  <Sun className="w-5 h-5" />
                  <span className="text-xs">{t.themeLight}</span>
                </Button>
                <Button
                  type="button"
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto py-3 transition-all"
                  onClick={() => setTheme('dark')}
                >
                  <Moon className="w-5 h-5" />
                  <span className="text-xs">{t.themeDark}</span>
                </Button>
                <Button
                  type="button"
                  variant={theme === 'system' ? 'default' : 'outline'}
                  className="flex flex-col items-center gap-2 h-auto py-3 transition-all"
                  onClick={() => setTheme('system')}
                >
                  <Monitor className="w-5 h-5" />
                  <span className="text-xs">{t.themeSystem}</span>
                </Button>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors">
              <div className="space-y-0.5">
                <Label htmlFor="notifications" className="flex items-center gap-2 cursor-pointer">
                  <Bell className="w-4 h-4" />
                  {t.notifications}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {t.notificationsDescription}
                </p>
              </div>
              <Switch
                id="notifications"
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              disabled={saveProfile.isPending || !hasChanges || !name.trim()}
              className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg shadow-primary/25"
            >
              {saveProfile.isPending ? t.saving : t.saveChanges}
            </Button>
          </CardContent>
        </Card>
      </form>

      <Card className="border-2 hover:border-primary/20 transition-all duration-300">
        <CardHeader className="bg-gradient-to-r from-accent/30 to-transparent">
          <CardTitle>{t.aboutApp}</CardTitle>
          <CardDescription>{t.aboutAppDescription}</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">{t.version}:</span> 1.0.0
            </p>
            <p>
              <span className="font-medium">{t.platform}:</span> Internet Computer
            </p>
            <p className="text-muted-foreground mt-4">
              {t.appInfo}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
