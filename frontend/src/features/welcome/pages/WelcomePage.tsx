import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Check, CircleHelp, Compass, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDesktop } from '../../../common/hooks/responsive/useDesktop';
import { useMobile } from '../../../common/hooks/responsive/useMobile';
import { ScrollReveal } from '../components/ScrollReveal';
import { LearningDialogue } from '../components/LearningDialogue';
import { StudySessionPreview } from '../components/StudySessionPreview';
import { LearningPath } from '../illustrations/LearningPath';

const lessonTabs = [
  { id: 'biology', label: 'Биология', unit: 'Урок 04', title: 'Как клетка получает энергию', question: 'Почему митохондрии называют энергетическими станциями клетки?', answer: 'Представь клетку как город. Митохондрии превращают питательные вещества в форму энергии, которую клетка может использовать. Как думаешь, где эта энергия нужна в первую очередь?', next: 'Сравни клетку с городом' },
  { id: 'math', label: 'Математика', unit: 'Тема 02', title: 'Проценты в повседневных задачах', question: 'Как быстро найти 15% от 240?', answer: 'Разбей 15% на 10% и 5%. Десятая часть от 240 — 24. Половина от 24 — это ещё 12. Сложи их: сколько получилось?', next: 'Реши пример с подсказкой' },
  { id: 'language', label: 'Английский', unit: 'Практика 01', title: 'Past Simple и важные события', question: 'Когда в английском нужен Past Simple?', answer: 'Вспомни конкретный момент в прошлом: yesterday, last week, in 2020. Что общего у этих слов и выражений?', next: 'Собери фразу о вчерашнем дне' },
] as const;

const heroMotion = 'animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both';

export function WelcomePage() {
  const [activeTab, setActiveTab] = useState<(typeof lessonTabs)[number]['id']>('biology');
  const isMobile = useMobile();
  const desktop = useDesktop();
  const compactPreview = isMobile || desktop.medium || desktop.short;
  const activeLesson = lessonTabs.find((lesson) => lesson.id === activeTab) ?? lessonTabs[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="absolute -top-20 left-4 z-50 rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:top-4" href="#main">Перейти к содержимому</a>
      <header className="sticky top-0 z-40 bg-background">
        <nav className="mx-auto flex h-[76px] w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 xl:px-10" aria-label="Основная навигация">
          <a className="inline-flex items-center gap-2.5 rounded-md font-semibold tracking-[-.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" href="#top" aria-label="fest — на главную"><span className="grid size-[31px] place-items-center rounded-[9px] bg-accent text-base font-semibold text-accent-foreground">f</span><span className="text-[19px]">fest<span className="text-primary">.</span></span></a>
          <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a className="underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current" href="#approach">Подход</a>
            <a className="underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current" href="#session">Учебная сессия</a>
            <a className="underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current" href="#how">Как работает</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/login">Войти</Link>
            <Link className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/signup">Начать учиться <ArrowUpRight size={15} /></Link>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="scroll-mt-20 overflow-hidden bg-accent">
          <div className="mx-auto grid w-full max-w-[1360px] items-center gap-10 px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-[clamp(30px,6vw,86px)] lg:pb-20 lg:pt-[clamp(55px,7vw,100px)] xl:px-10">
            <div className={`${heroMotion} relative z-10 max-w-[720px]`}>
              <p className="mb-[22px] inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[.01em] text-secondary-foreground"><span className="grid size-[27px] place-items-center rounded-full border border-secondary-foreground/30"><BrainCircuit size={15} /></span> ИИ в учебном процессе</p>
              <h1 className="max-w-[690px] text-[clamp(4.2rem,8.3vw,7.7rem)] font-semibold leading-[.91] tracking-[-.085em] text-secondary-foreground max-sm:text-[clamp(3.25rem,15vw,4.5rem)]">Учиться<br className="hidden sm:block" /> значит <span className="relative z-0 whitespace-nowrap after:absolute after:-z-10 after:bottom-[.03em] after:left-[.02em] after:right-0 after:h-[.19em] after:rotate-[-1.5deg] after:bg-primary-foreground/45 after:content-['']">понимать.</span></h1>
              <div className="mt-[30px] grid max-w-[490px] justify-items-start gap-[19px]">
                <p className="max-w-[420px] text-[clamp(16px,1.45vw,18px)] leading-relaxed text-secondary-foreground/80">Учебная среда, где ИИ помогает разобраться в теме, задаёт вопросы и подсказывает следующий шаг.</p>
                <div className="flex flex-wrap items-center gap-4 max-sm:gap-x-3 max-sm:gap-y-2">
                  <Link className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-sm:min-h-[46px] max-sm:px-3.5 max-sm:text-xs" to="/signup">Попробовать формат <ArrowRight size={17} /></Link>
                  <a className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-secondary-foreground underline decoration-secondary-foreground/40 underline-offset-4 transition-[gap] hover:gap-3 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-sm:text-xs" href="#session">Смотреть пример <ArrowDown size={15} /></a>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground/80"><Sparkles size={13} /> Демонстрационный сценарий обучения</span>
              </div>
            </div>
            <div className={`${heroMotion} min-w-0 [animation-delay:100ms]`}>
              <StudySessionPreview activeTab={activeTab} onTabChange={setActiveTab} activeLesson={activeLesson} compact={compactPreview} />
            </div>
          </div>
          <div className="mx-auto flex min-h-[54px] w-full max-w-[1360px] items-center justify-between border-t border-secondary-foreground/20 px-5 text-[11px] font-medium tracking-[.02em] text-secondary-foreground/80 sm:px-8 xl:px-10"><span>Объяснить · попробовать · закрепить</span><a className="inline-flex items-center gap-2" href="#approach">Прокрутите, чтобы увидеть подход <ArrowDown size={14} /></a></div>
        </section>

        <section id="approach" className="scroll-mt-20 bg-background">
          <div className="mx-auto grid w-full max-w-[1360px] items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.86fr_1.14fr] lg:gap-20 lg:py-[clamp(72px,9vw,126px)] xl:px-10">
            <ScrollReveal className="max-w-[600px]">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.055em] text-primary">От ответа к пониманию</p>
              <h2 className="max-w-[650px] text-[clamp(35px,4.8vw,62px)] font-medium leading-[1.02] tracking-[-.065em]">ИИ не проходит путь за вас.<br /><span className="text-primary">Он помогает идти дальше.</span></h2>
              <p className="mt-5 max-w-[500px] text-base leading-[1.7] text-muted-foreground">Вместо готового решения — объяснение, которое помогает связать новую тему с тем, что вы уже знаете. Затем — возможность попробовать самому.</p>
              <a className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-foreground underline decoration-foreground/35 underline-offset-4 transition-[gap] hover:gap-3 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href="#how">Посмотреть учебный цикл <ArrowRight size={15} /></a>
            </ScrollReveal>
            <ScrollReveal><LearningPath /></ScrollReveal>
          </div>
        </section>

        <section id="session" className="scroll-mt-20 bg-secondary/50">
          <div className="mx-auto grid w-full max-w-[1360px] items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:py-[clamp(72px,9vw,126px)] xl:px-10">
            <ScrollReveal><LearningDialogue /></ScrollReveal>
            <ScrollReveal className="max-w-[530px]">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.055em] text-primary">Вопрос становится началом</p>
              <h2 className="max-w-[520px] text-[clamp(35px,4.8vw,62px)] font-medium leading-[1.02] tracking-[-.065em]">Подсказка, которая оставляет место вашему ответу.</h2>
              <p className="mt-5 max-w-[500px] text-base leading-[1.7] text-muted-foreground">Ученик формулирует вопрос. ИИ предлагает понятную аналогию и встречный вопрос — чтобы новая мысль успела стать своей.</p>
              <div className="mt-[26px] grid gap-3">
                <div className="flex items-center gap-2.5 text-[13px] font-medium"><span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check size={14} /></span> Объяснение через знакомый контекст</div>
                <div className="flex items-center gap-2.5 text-[13px] font-medium"><span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check size={14} /></span> Вопрос, который ведёт к размышлению</div>
                <div className="flex items-center gap-2.5 text-[13px] font-medium"><span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check size={14} /></span> Следующий шаг для самостоятельной практики</div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 bg-secondary-foreground text-primary-foreground">
          <div className="mx-auto w-full max-w-[1360px] px-5 py-20 sm:px-8 sm:py-24 lg:py-[clamp(72px,9vw,126px)] xl:px-10">
            <ScrollReveal className="flex items-end justify-between gap-9 max-md:flex-col max-md:items-start max-md:gap-4">
              <div><p className="mb-5 text-xs font-bold uppercase tracking-[.055em] text-accent">Учебная сессия</p><h2 className="max-w-[580px] text-[clamp(35px,4.8vw,62px)] font-medium leading-[1.02] tracking-[-.065em]">Три шага к своей мысли.</h2></div>
              <p className="mb-1 max-w-[390px] text-base leading-[1.7] text-primary-foreground/75">ИИ помогает поддерживать ход занятий, а понимание и решение остаются за учеником.</p>
            </ScrollReveal>
            <div className="mt-16 grid grid-cols-1 divide-y divide-primary-foreground/20 border-t border-primary-foreground/20 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                { title: 'Сформулируйте вопрос', body: 'Начните с того места, где тема перестала складываться.', icon: CircleHelp, meta: 'УЧЕНИК СПРАШИВАЕТ' },
                { title: 'Разберите идею', body: 'ИИ предлагает аналогию или наводящий вопрос по теме урока.', icon: BrainCircuit, meta: 'ИИ ПОМОГАЕТ ПОНЯТЬ' },
                { title: 'Попробуйте сами', body: 'Закрепите мысль задачей и выберите, куда двигаться дальше.', icon: Compass, meta: 'ЗНАНИЕ ПЕРЕХОДИТ В ДЕЙСТВИЕ' },
              ].map(({ title, body, icon: Icon, meta }, index) => (
                <ScrollReveal className="h-full" key={title}>
                  <article className={`min-h-[260px] py-6 pr-6 ${index === 0 ? 'md:pl-0' : 'md:pl-6'}`}>
                    <div className="flex items-center justify-between text-accent"><span className="font-mono text-[11px] text-primary-foreground/60">0{index + 1}</span><Icon size={19} strokeWidth={1.8} /></div>
                    <p className="mt-[42px] font-mono text-[9px] tracking-[.07em] text-primary-foreground/65">{meta}</p><h3 className="mt-3 text-[clamp(19px,2vw,24px)] font-medium tracking-[-.035em]">{title}</h3><p className="mt-2 max-w-[300px] text-[13px] leading-relaxed text-primary-foreground/75">{body}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-accent">
          <ScrollReveal className="mx-auto flex min-h-[260px] w-full max-w-[1360px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center xl:px-10">
            <div><p className="mb-4 text-xs font-bold uppercase tracking-[.055em] text-primary">Ваш следующий учебный шаг</p><h2 className="text-[clamp(38px,5.4vw,68px)] font-medium leading-[1.02] tracking-[-.065em]">Любопытство —<br /> хороший план.</h2><p className="mt-3 text-[15px] text-secondary-foreground/80">Начните с вопроса и посмотрите, куда приведёт разговор.</p></div>
            <Link className="inline-flex min-h-[50px] shrink-0 items-center gap-3 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/signup">Создать аккаунт <ArrowRight size={17} /></Link>
          </ScrollReveal>
        </section>
      </main>

      <footer className="bg-background text-muted-foreground">
        <div className="mx-auto flex min-h-[78px] w-full max-w-[1360px] flex-col justify-between gap-4 border-t border-border px-5 py-6 text-sm sm:flex-row sm:items-center sm:px-8 xl:px-10">
          <a className="inline-flex w-fit items-center gap-2.5 rounded-md font-semibold tracking-[-.04em] text-foreground" href="#top"><span className="grid size-[25px] place-items-center rounded-md bg-accent text-[13px] font-semibold text-accent-foreground">f</span><span>fest<span className="text-primary">.</span></span></a>
          <p className="text-xs">Демонстрационная концепция ИИ в обучении.</p>
          <div className="flex items-center gap-5"><Link className="transition-colors hover:text-foreground" to="/login">Войти</Link><Link className="transition-colors hover:text-foreground" to="/signup">Регистрация</Link></div>
        </div>
      </footer>
    </div>
  );
}
