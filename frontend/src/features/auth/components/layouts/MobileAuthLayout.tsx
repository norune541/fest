import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthCardTransition } from '../../illustrations/AuthCardTransition';
import { MobileLearningScene } from '../../illustrations/MobileLearningScene';
import { Brand } from '../Brand';
import type { AuthLayoutProps } from '../AuthLayoutProps';

export function MobileAuthLayout({ title, description, activeRoute, children }: AuthLayoutProps) {
  const isLogin = activeRoute === 'login';

  return (
    <main className="relative flex min-h-svh flex-col overflow-x-clip bg-gradient-to-br from-primary via-secondary-foreground to-primary text-foreground">
      <section className="relative isolate min-h-[13.5rem] overflow-hidden bg-transparent text-primary-foreground" aria-label="Пример обучения с ИИ">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -left-28 -top-36 size-80 rounded-full bg-white/[.09]" />
          <div className="absolute -right-16 -top-24 size-56 rounded-full border border-white/15" />
          <div className="absolute -bottom-40 left-[-28%] h-72 w-[150%] rounded-[50%] bg-white/[.08]" />
        </div>
        <div className="relative z-10 flex items-center justify-between gap-2 px-5 pt-[max(.75rem,env(safe-area-inset-top))]">
          <Brand compact />
          <span className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-2.5 text-[.7rem] font-medium">
            <Sparkles aria-hidden="true" size={13} className="text-accent" /> ИИ-репетитор
          </span>
        </div>
        <div className="relative z-10 px-5 pt-5">
          <h2 className="max-w-[16ch] text-[1.3rem] font-medium leading-[1.08] tracking-[-0.035em]">Сложное становится понятнее.</h2>
          <p className="mt-2 max-w-[14ch] text-sm leading-snug text-primary-foreground/75">Шаг за шагом, в твоём темпе.</p>
        </div>
        <MobileLearningScene />
      </section>

      <section className="relative z-20 isolate mx-2.5 -mt-5 flex flex-1 flex-col rounded-[1.5rem] border border-border/70 bg-card px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_14px_42px_rgba(24,28,79,.12)] [&_[data-slot=field-group]]:gap-3" aria-label={isLogin ? 'Вход' : 'Регистрация'}>
        <AuthCardTransition />
        <div className="mx-auto flex w-full max-w-[27rem] flex-1 flex-col gap-3">
          <header>
            <p className="mb-1.5 text-[.68rem] font-semibold uppercase tracking-[.16em] text-primary">{isLogin ? 'Рады видеть снова' : 'Начни с одного шага'}</p>
            <h1 className="text-[1.65rem] font-semibold leading-tight tracking-[-0.04em]">{title}</h1>
            <p className="mt-1.5 text-[.8125rem] leading-snug text-muted-foreground">{description}</p>
          </header>
          {children}
          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? 'Впервые в fest? ' : 'Уже есть аккаунт? '}
            <Link className="inline-flex min-h-11 items-center px-1 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to={isLogin ? '/signup' : '/login'}>
              {isLogin ? 'Зарегистрироваться' : 'Войти'}
            </Link>
          </p>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">Продолжая, вы создаёте личный профиль fest.</p>
        </div>
      </section>
    </main>
  );
}
