import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { registerSchema, type RegisterDto } from '@fest/shared';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { AuthLayout } from '../components/AuthLayout';
import { useRegister } from '../hooks/auth/useRegister';

export function SignupPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof RegisterDto, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const register = useRegister();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = registerSchema.safeParse({ firstName, lastName, email, password });
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      setFieldErrors({
        firstName: errors.firstName?.[0],
        lastName: errors.lastName?.[0],
        email: errors.email?.[0],
        password: errors.password?.[0],
      });
      return;
    }

    const { firstName: parsedFirstName, lastName: parsedLastName, ...credentials } = result.data;
    setFieldErrors({});
    register.mutate({
      ...credentials,
      ...(parsedFirstName && { firstName: parsedFirstName }),
      ...(parsedLastName && { lastName: parsedLastName }),
    });
  }

  return (
    <AuthLayout title="Создать аккаунт" description="Создайте профиль, чтобы учиться с ИИ." activeRoute="signup">
      <form className="w-full" noValidate onSubmit={handleSubmit}>
        <FieldGroup className="gap-4">
          {register.error && <Alert variant="destructive" role="alert"><AlertDescription>{register.error.message}</AlertDescription></Alert>}
          <div className="grid min-w-0 grid-cols-1 gap-4 min-[1120px]:grid-cols-2">
            <Field data-invalid={Boolean(fieldErrors.firstName)}>
              <FieldLabel className="text-sm font-medium" htmlFor="first-name">Имя <span className="text-muted-foreground">(необязательно)</span></FieldLabel>
              <Input className="h-12 rounded-xl bg-card px-4 text-base min-[840px]:text-sm" id="first-name" autoComplete="given-name" value={firstName} aria-invalid={Boolean(fieldErrors.firstName)} aria-describedby={fieldErrors.firstName ? 'signup-first-name-error' : undefined} onChange={(event) => { setFirstName(event.target.value); setFieldErrors((current) => ({ ...current, firstName: undefined })); }} />
              <FieldError id="signup-first-name-error">{fieldErrors.firstName}</FieldError>
            </Field>
            <Field data-invalid={Boolean(fieldErrors.lastName)}>
              <FieldLabel className="text-sm font-medium" htmlFor="last-name">Фамилия <span className="text-muted-foreground">(необязательно)</span></FieldLabel>
              <Input className="h-12 rounded-xl bg-card px-4 text-base min-[840px]:text-sm" id="last-name" autoComplete="family-name" value={lastName} aria-invalid={Boolean(fieldErrors.lastName)} aria-describedby={fieldErrors.lastName ? 'signup-last-name-error' : undefined} onChange={(event) => { setLastName(event.target.value); setFieldErrors((current) => ({ ...current, lastName: undefined })); }} />
              <FieldError id="signup-last-name-error">{fieldErrors.lastName}</FieldError>
            </Field>
          </div>
          <Field data-invalid={Boolean(fieldErrors.email)}>
            <FieldLabel className="text-sm font-medium" htmlFor="email">Электронная почта</FieldLabel>
            <Input className="h-12 rounded-xl bg-card px-4 text-base min-[840px]:text-sm" id="email" type="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="email" placeholder="name@example.com" value={email} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'signup-email-error' : undefined} onChange={(event) => { setEmail(event.target.value); setFieldErrors((current) => ({ ...current, email: undefined })); }} />
            <FieldError id="signup-email-error">{fieldErrors.email}</FieldError>
          </Field>
          <Field data-invalid={Boolean(fieldErrors.password)}>
            <FieldLabel className="text-sm font-medium" htmlFor="password">Пароль</FieldLabel>
            <div className="relative">
              <Input className="h-12 rounded-xl bg-card px-4 pr-14 text-base min-[840px]:text-sm" id="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Придумайте пароль" value={password} aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? 'signup-password-error' : undefined} onChange={(event) => { setPassword(event.target.value); setFieldErrors((current) => ({ ...current, password: undefined })); }} />
              <button className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" type="button" aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            </div>
            <FieldDescription className="text-xs text-muted-foreground">От 8 до 72 символов.</FieldDescription>
            <FieldError id="signup-password-error">{fieldErrors.password}</FieldError>
          </Field>
          <Button className="h-12 w-full rounded-xl text-base min-[840px]:text-sm" type="submit" disabled={register.isPending}>
            {register.isPending && <LoaderCircle className="animate-spin" data-icon="inline-start" />}
            {register.isPending ? 'Создаём аккаунт…' : 'Создать аккаунт'}
          </Button>
          {register.isSuccess && <p className="text-center text-sm text-primary" role="status">Аккаунт создан для {register.data.user.email}.</p>}
        </FieldGroup>
      </form>
    </AuthLayout>
  );
}
