import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation, Language } from '../lib/i18n';
import { LanguagePreference } from '../backend';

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

export default function ProfileSetupDialog() {
  const [name, setName] = useState('');
  const saveProfile = useSaveCallerUserProfile();
  const { language } = useLanguage();
  const t = useTranslation(language);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      saveProfile.mutate({
        name: name.trim(),
        language: frontendLanguageToBackend(language),
        theme: 'system',
        notificationsEnabled: true,
      });
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            {t.profileSetup}
          </DialogTitle>
          <DialogDescription>
            {t.profileSetupDescription}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t.yourName}</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.namePlaceholder}
              required
              autoFocus
              className="transition-all focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg shadow-primary/25" 
            disabled={saveProfile.isPending || !name.trim()}
          >
            {saveProfile.isPending ? t.saving : t.start}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
