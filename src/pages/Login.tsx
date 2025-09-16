import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { PasswordInput } from '@/components/PasswordInput';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { validateCredentials } from '@/lib/auth';
import { validateEmail, sanitizeInput } from '@/lib/validators';
import { toast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';

export default function Login() {
  const { session, login } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Redirect if already logged in
  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = t.login.errors.required;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t.login.errors.email;
    }

    if (!formData.password) {
      newErrors.password = t.login.errors.required;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const normalizedEmail = formData.email.trim().toLowerCase();
      const user = validateCredentials(normalizedEmail, formData.password);

      if (user) {
        login(user, formData.remember);
        navigate('/dashboard');
      } else {
        toast({
          title: t.login.errors.invalid,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: t.login.errors.invalid,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-8">

          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  BADGE
                </h1>
                <p className="text-lg text-muted-foreground -mt-1">Claimed</p>
                <p className="text-xs text-muted-foreground">Powered by Certiprof</p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-center">{t.login.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t.login.email}*</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="pl-10"
                      placeholder={t.login.email}
                    />
                  </div>
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <PasswordInput
                  id="password"
                  label={`${t.login.password}*`}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder={t.login.password}
                  error={errors.password}
                />

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={formData.remember}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, remember: checked === true }))}
                    />
                    <Label htmlFor="remember" className="text-sm">
                      {t.login.remember}
                    </Label>
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="link" className="text-sm p-0 h-auto">
                        {t.login.forgotPassword}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{t.login.forgotPassword}</DialogTitle>
                      </DialogHeader>
                      <p className="text-sm text-muted-foreground">
                        Esta función no está disponible en la demo. En una aplicación real, aquí podrías restablecer tu contraseña.
                      </p>
                    </DialogContent>
                  </Dialog>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#073867] hover:bg-[#073867]/90 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading...' : t.login.submit}
                </Button>
              </form>
              
              <div className="text-center mt-6">
                <Link to="/register" className="text-primary hover:underline">
                  {t.login.register}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Language Switch */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitch />
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#073867] to-black items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#073867]/80 via-[#073867]/40 to-black/60"></div>
        <div className="relative z-10 text-center text-white space-y-6 p-12 max-w-lg">
          <div className="mb-8">
            <div className="text-7xl mb-4 filter drop-shadow-2xl">🎓</div>
            <div className="w-24 h-1 bg-gradient-to-r from-white/60 to-transparent mx-auto mb-6"></div>
          </div>
          <h2 className="text-4xl font-bold leading-tight bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-xl text-white/90 leading-relaxed font-light">
            Sign in to manage your digital badges and achievements
          </p>
          <div className="pt-4">
            <div className="flex justify-center space-x-2">
              <div className="w-2 h-2 bg-white/40 rounded-full"></div>
              <div className="w-2 h-2 bg-white/60 rounded-full"></div>
              <div className="w-2 h-2 bg-white/40 rounded-full"></div>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-32 h-32 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>
    </div>
  );
}