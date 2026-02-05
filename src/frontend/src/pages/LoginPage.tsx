import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslation } from '../lib/i18n';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Sparkles, Shield, Cloud } from 'lucide-react';
import LanguageSelect from '../components/LanguageSelect';

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const { language } = useLanguage();
  const t = useTranslation(language);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Language selector at the top */}
        <div className="flex justify-end">
          <LanguageSelect />
        </div>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 shadow-2xl shadow-primary/25 mb-4">
            <BookOpen className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            {t.appName}
          </h1>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">
            {t.appDescription}
          </p>
        </div>

        <Card className="border-2 shadow-2xl bg-card/50 backdrop-blur">
          <CardHeader className="text-center bg-gradient-to-r from-primary/10 to-transparent pb-8">
            <CardTitle className="text-2xl">{t.login}</CardTitle>
            <CardDescription className="text-base">
              {t.loginDescription}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <Button
              onClick={handleLogin}
              disabled={loginStatus === 'logging-in'}
              className="w-full h-12 text-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all shadow-lg shadow-primary/25"
            >
              {loginStatus === 'logging-in' ? t.loading : t.login}
            </Button>

            <div className="grid md:grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary/5 to-transparent hover:from-primary/10 transition-all">
                <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold mb-1">{t.featurePrivate}</h3>
                <p className="text-xs text-muted-foreground">{t.featurePrivateDesc}</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-chart-2/10 to-transparent hover:from-chart-2/20 transition-all">
                <Cloud className="w-8 h-8 mx-auto mb-2 text-chart-2" />
                <h3 className="font-semibold mb-1">{t.featureSecure}</h3>
                <p className="text-xs text-muted-foreground">{t.featureSecureDesc}</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-gradient-to-br from-chart-1/10 to-transparent hover:from-chart-1/20 transition-all">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-chart-1" />
                <h3 className="font-semibold mb-1">{t.featureBeautiful}</h3>
                <p className="text-xs text-muted-foreground">{t.featureBeautifulDesc}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
