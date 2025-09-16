import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { PasswordInput } from '@/components/PasswordInput';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { createUser } from '@/lib/auth';
import { validateEmail, validatePassword, sanitizeInput } from '@/lib/validators';
import { toast } from '@/hooks/use-toast';

const countries = [
  'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Costa Rica', 'Ecuador', 
  'El Salvador', 'Guatemala', 'Honduras', 'Mexico', 'Nicaragua', 'Panama', 
  'Paraguay', 'Peru', 'Spain', 'United States', 'Uruguay', 'Venezuela'
];

export default function Register() {
  const { session } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    country: '',
    email: '',
    password: '',
    updates: false,
    terms: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Redirect if already logged in
  if (session) {
    return <Navigate to="/dashboard" replace />;
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = t.login.errors.required;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = t.login.errors.required;
    }

    if (!formData.country) {
      newErrors.country = t.login.errors.required;
    }

    if (!formData.email) {
      newErrors.email = t.login.errors.required;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t.login.errors.email;
    }

    if (!formData.password) {
      newErrors.password = t.login.errors.required;
    } else if (!validatePassword(formData.password)) {
      newErrors.password = t.login.errors.passLen;
    }

    if (!formData.terms) {
      newErrors.terms = t.login.errors.required;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const userData = {
        firstName: sanitizeInput(formData.firstName),
        lastName: sanitizeInput(formData.lastName),
        country: formData.country,
        email: sanitizeInput(formData.email),
        password: formData.password
      };

      const success = createUser(userData);

      if (success) {
        toast({
          title: t.register.success,
          description: "Please login with your credentials"
        });
        setTimeout(() => navigate('/login'), 2000);
      } else {
        toast({
          title: t.register.exists,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Registration failed",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex relative overflow-hidden">
      {/* Language Switch */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitch />
      </div>

      {/* Left side - Image */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#073867] to-black items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#073867]/80 via-[#073867]/40 to-black/60"></div>
        <div className="relative z-10 flex flex-col justify-center p-8 text-white h-full max-w-lg">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">BADGE</h1>
              <p className="text-base -mt-1">Claimed</p>
              <p className="text-xs opacity-80">Powered by Certiprof</p>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-3 text-yellow-400 leading-tight">
            {t.register.hero.title}
          </h2>
          
          <p className="text-base opacity-90 mb-4 leading-relaxed">
            {t.register.hero.description}
          </p>

          <ul className="space-y-2 text-sm leading-snug">
            {t.register.hero.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-3 mt-1">•</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-32 h-32 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-slate-50">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-center text-muted-foreground">
                {t.register.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="firstName" className="text-sm">{t.register.firstName}*</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    placeholder={t.register.firstName}
                    className="h-9"
                  />
                  {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="lastName" className="text-sm">{t.register.lastName}*</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                    placeholder={t.register.lastName}
                    className="h-9"
                  />
                  {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="email" className="text-sm">{t.register.email}*</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder={t.register.email}
                    className="h-9"
                  />
                  {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="country" className="text-sm">{t.register.country}*</Label>
                  <Select value={formData.country} onValueChange={(value) => setFormData(prev => ({ ...prev, country: value }))}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder={t.register.country} />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.country && <p className="text-xs text-destructive">{errors.country}</p>}
                </div>

                <PasswordInput
                  id="password"
                  label={`${t.register.password}*`}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder={t.register.password}
                  error={errors.password}
                  autoComplete="new-password"
                />

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="updates"
                    checked={formData.updates}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, updates: checked === true }))}
                  />
                  <Label htmlFor="updates" className="text-xs leading-relaxed">
                    {t.register.updates}
                  </Label>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.terms}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, terms: checked === true }))}
                  />
                  <Label htmlFor="terms" className="text-xs leading-relaxed">
                    {t.register.terms} <Link to="#" className="text-primary hover:underline">Terms of Service</Link> and <Link to="#" className="text-primary hover:underline">Privacy Policy</Link>
                    <span className="text-destructive ml-1">*</span>
                  </Label>
                </div>
                {errors.terms && <p className="text-xs text-destructive">{errors.terms}</p>}

                <Button
                  type="submit"
                  className="w-full bg-[#073867] hover:bg-[#073867]/90 text-white h-9"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : t.register.submit}
                </Button>
              </form>

              <div className="text-center mt-4">
                <Link to="/login" className="text-primary hover:underline text-sm">
                  {t.register.login}
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}