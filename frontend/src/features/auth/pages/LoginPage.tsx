import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { loginSchema, type LoginDto } from '@fest/shared';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { AuthLayout } from '../components/AuthLayout';
import { useLogin } from '../hooks/auth/useLogin';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof LoginDto, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const login = useLogin();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      setFieldErrors({ email: errors.email?.[0], password: errors.password?.[0] });
      return;
    }

    setFieldErrors({});
    login.mutate(result.data);
  }

  return (
    <AuthLayout title="Войти в fest" description="Продолжите обучение с ИИ-помощником." activeRoute="login">
      <form className="w-full" noValidate onSubmit={handleSubmit}>
        <FieldGroup className="gap-5">
          {login.error && <Alert variant="destructive" role="alert"><AlertDescription>{login.error.message}</AlertDescription></Alert>}
          <Field data-invalid={Boolean(fieldErrors.email)}>
            <FieldLabel className="text-sm font-medium" htmlFor="email">Электронная почта</FieldLabel>
            <Input className="h-12 rounded-xl bg-card px-4 text-base min-[840px]:text-sm" id="email" type="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="email" placeholder="name@example.com" value={email} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'login-email-error' : undefined} onChange={(event) => { setEmail(event.target.value); setFieldErrors((current) => ({ ...current, email: undefined })); }} />
            <FieldError id="login-email-error">{fieldErrors.email}</FieldError>
          </Field>
          <Field data-invalid={Boolean(fieldErrors.password)}>
            <FieldLabel className="text-sm font-medium" htmlFor="password">Пароль</FieldLabel>
            <div className="relative">
              <Input className="h-12 rounded-xl bg-card px-4 pr-14 text-base min-[840px]:text-sm" id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Введите пароль" value={password} aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? 'login-password-error' : undefined} onChange={(event) => { setPassword(event.target.value); setFieldErrors((current) => ({ ...current, password: undefined })); }} />
              <button className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" type="button" aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            </div>
            <FieldError id="login-password-error">{fieldErrors.password}</FieldError>
          </Field>
          <Button className="h-12 w-full rounded-xl text-base min-[840px]:text-sm" type="submit" disabled={login.isPending}>
            {login.isPending && <LoaderCircle className="animate-spin" data-icon="inline-start" />}
            {login.isPending ? 'Входим…' : 'Войти'}
          </Button>
          {login.isSuccess && <p className="text-center text-sm text-primary" role="status">Вы вошли как {login.data.user.email}.</p>}
        </FieldGroup>
      </form>
    </AuthLayout>
  );
}
