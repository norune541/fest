import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LearningNetwork } from '../../illustrations/LearningNetwork';
import { MobileIntroPattern } from '../../illustrations/MobileIntroPattern';
import { Brand } from '../Brand';
import type { AuthLayoutProps } from '../AuthLayoutProps';

type AdaptiveAuthLayoutProps = AuthLayoutProps & {
  isSinglePane: boolean;
  showMobileIntro: boolean;
  isCompactHeight: boolean;
};

export function AdaptiveAuthLayout({ title, description, activeRoute, children, isSinglePane, showMobileIntro, isCompactHeight }: AdaptiveAuthLayoutProps) {
  const isLogin = activeRoute === 'login';

  return (
    <main className={`min-h-svh overflow-x-clip bg-background text-foreground ${isSinglePane ? 'flex flex-col' : 'grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]'}`}>
      <section className={`order-1 flex min-w-0 flex-col ${isSinglePane ? 'min-h-svh px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-7' : 'min-h-svh px-10 py-8 xl:px-16'}`}>
        {showMobileIntro ? (
          <section aria-label="Пример обучения с ИИ" className="relative mx-auto w-full max-w-[27rem] overflow-hidden rounded-[1.5rem] bg-primary px-5 py-4 text-primary-foreground sm:px-6 sm:py-5">
            <MobileIntroPattern />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <Brand compact />
              <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-primary-foreground/25 px-3 text-xs font-medium"><Sparkles aria-hidden="true" size={14} />ИИ-репетитор</span>
            </div>
            <h2 className="relative z-10 mt-4 max-w-[20ch] text-xl font-medium leading-tight tracking-[-0.025em]">Сложное становится понятнее, шаг за шагом.</h2>
            <div className="relative z-10 mt-4 grid gap-2 text-sm leading-snug">
              <p className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-primary-foreground/15 px-3.5 py-2.5">Что означает ¾?</p>
              <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-background px-3.5 py-2.5 text-foreground">Три из четырёх равных частей.</p>
            </div>
          </section>
        ) : (
          <Brand />
        )}

        <div className={`mx-auto flex w-full max-w-[27rem] flex-col ${isSinglePane ? isCompactHeight ? 'mt-5 gap-5' : 'mt-6 gap-5' : 'my-auto gap-6'}`}>
          <header>
            <h1 className="text-[1.75rem] font-medium leading-tight tracking-[-0.035em] sm:text-3xl">{title}</h1>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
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

      {!isSinglePane && (
        <aside className="sticky top-0 z-10 order-2 grid h-svh min-h-0 min-w-0 grid-rows-[auto_1fr_auto] self-start gap-6 overflow-hidden bg-primary px-10 py-9 text-primary-foreground xl:px-16 xl:py-12" aria-label="Обучение с ИИ">
          <div className="relative z-10 flex items-center gap-2.5 text-sm text-primary-foreground/80">
            <span className="grid size-8 place-items-center rounded-full border border-primary-foreground/25 text-accent"><Sparkles aria-hidden="true" size={16} /></span>
            <span>fest · обучение с ИИ</span>
          </div>
          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40" aria-hidden="true">
            <LearningNetwork />
          </div>
          <section className="relative z-10 mx-auto flex w-full max-w-[25rem] flex-col gap-4 self-center rounded-2xl border border-border/80 bg-background p-5 text-foreground shadow-xl" aria-label="Пример диалога с ИИ">
            <div className="flex items-center gap-2 text-sm font-medium"><span className="grid size-8 place-items-center rounded-xl bg-secondary text-primary"><Sparkles size={16} aria-hidden="true" /></span><span>Пример диалога</span><span className="ml-auto rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">ИИ-помощник</span></div>
            <p className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-secondary px-3.5 py-3 text-sm leading-relaxed text-secondary-foreground">Объясни дроби на простом примере</p>
            <p className="max-w-[94%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-3 text-sm leading-relaxed text-foreground">Представь шоколадку из 4 долек. Если взять 3, это и будет ¾: три части из четырёх.</p>
          </section>
          <div className="relative z-10 max-w-lg">
            <h2 className="max-w-[17ch] text-3xl font-medium leading-[1.08] tracking-[-0.035em] xl:text-4xl">Сложное становится понятнее, шаг за шагом.</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/80 lg:text-base">Задавайте вопросы ИИ, разбирайте темы в своём темпе и возвращайтесь к сложному без спешки.</p>
            <span className="mt-6 inline-flex size-9 items-center justify-center rounded-full border border-primary-foreground/25 text-accent"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </div>
        </aside>
      )}
    </main>
  );
}
