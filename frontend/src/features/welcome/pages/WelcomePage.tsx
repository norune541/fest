import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Check, CircleHelp, Compass, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/ScrollReveal';
import { LearningDialogue } from '../components/LearningDialogue';
import { StudySessionPreview } from '../components/StudySessionPreview';

const lessonTabs = [
  { id: 'biology', label: 'Биология', unit: 'Урок 04', title: 'Как клетка получает энергию', question: 'Почему митохондрии называют энергетическими станциями клетки?', answer: 'Представь клетку как город. Митохондрии превращают питательные вещества в форму энергии, которую клетка может использовать. Где эта энергия может пригодиться?', next: 'Подумай, каким будет следующий вопрос.', progress: 0.42 },
  { id: 'math', label: 'Математика', unit: 'Тема 02', title: 'Проценты в повседневных задачах', question: 'Как быстро найти 15% от 240?', answer: 'Разбей 15% на 10% и 5%. Десятая часть от 240 — 24. Половина от 24 — ещё 12. Какое число получится, если их сложить?', next: 'Проверь ход решения на другом числе.', progress: 0.68 },
  { id: 'language', label: 'Английский', unit: 'Практика 01', title: 'Past Simple и важные события', question: 'Когда в английском нужен Past Simple?', answer: 'Вспомни конкретный момент в прошлом: yesterday, last week, in 2020. Что общего у этих слов и выражений?', next: 'Составь фразу о том, что было вчера.', progress: 0.86 },
] as const;

export function WelcomePage() {
  const [activeTab, setActiveTab] = useState<(typeof lessonTabs)[number]['id']>('biology');
  const activeLesson = lessonTabs.find((lesson) => lesson.id === activeTab) ?? lessonTabs[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="absolute -top-20 left-4 z-50 rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:top-4" href="#main">Перейти к содержимому</a>
      <header className="sticky top-0 z-40 bg-background">
        <nav className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-8" aria-label="Основная навигация">
          <a className="inline-flex min-h-11 items-center gap-2.5 rounded-md font-semibold tracking-[-.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" href="#top" aria-label="fest — на главную"><span className="grid size-[31px] place-items-center rounded-[9px] bg-accent text-base font-semibold text-accent-foreground">f</span><span className="text-[19px]">fest<span className="text-primary">.</span></span></a>
          <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a className="underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current" href="#approach">Подход</a>
            <a className="underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current" href="#session">Пример диалога</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/login">Войти</Link>
            <Link className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/signup">Регистрация <ArrowUpRight size={15} /></Link>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="scroll-mt-20 bg-accent">
          <div className="mx-auto w-full max-w-[1240px] px-5 pb-8 pt-9 sm:px-8 sm:pb-10 sm:pt-12 lg:pt-14">
            <div className="grid items-end gap-6 md:grid-cols-[1fr_auto] md:gap-10">
              <div className="welcome-hero-enter-left max-w-[760px]">
                <span aria-hidden="true" className="welcome-accent-line mb-5 block h-1 w-14 origin-left rounded-full bg-primary" />
                <h1 className="text-[clamp(3rem,7.2vw,6.5rem)] font-semibold leading-[.94] tracking-[-.055em] text-secondary-foreground">Разобраться —<br className="hidden sm:block" /> важнее, чем угадать ответ.</h1>
                <p className="mt-5 max-w-[590px] text-[clamp(16px,1.5vw,19px)] leading-relaxed text-secondary-foreground/85">Концепция fest — учебный диалог, который ведёт от вопроса к своей мысли через понятное объяснение и самостоятельную практику.</p>
              </div>
              <div className="welcome-hero-enter-right flex flex-col items-start gap-2 md:items-end">
                <Link className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/signup">Начать учиться <ArrowRight size={17} /></Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary-foreground/80"><Sparkles size={13} /> Концепция учебной среды с ИИ</span>
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <div className="welcome-preview-enter">
                <StudySessionPreview activeTab={activeTab} onTabChange={setActiveTab} activeLesson={activeLesson} />
              </div>
            </div>
            <a className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary-foreground underline decoration-secondary-foreground/40 underline-offset-4 transition-[gap] hover:gap-3 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href="#approach">Как устроен подход <ArrowDown size={15} /></a>
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 bg-background">
          <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:py-28">
            <ScrollReveal direction="left" className="max-w-[500px]">
              <h2 className="text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-.045em]">ИИ поддерживает ход мысли. Решение остаётся вашим.</h2>
              <p className="mt-5 text-base leading-[1.7] text-muted-foreground">Вместо того чтобы сразу перескакивать к результату, учебный диалог помогает связать новую тему со знакомым и сделать следующий шаг самостоятельно.</p>
            </ScrollReveal>
            <div className="grid gap-0 border-t border-border md:grid-cols-3 md:border-t-0">
              {[
                { title: 'Спросить', body: 'Начните с места, где объяснение перестало складываться.', icon: CircleHelp },
                { title: 'Разобраться', body: 'Свяжите идею со знакомым примером и подумайте над встречным вопросом.', icon: BrainCircuit },
                { title: 'Попробовать', body: 'Сформулируйте ответ своими словами и выберите следующий шаг.', icon: Compass },
              ].map(({ title, body, icon: Icon }, index) => (
                <ScrollReveal key={title} direction={index === 0 ? 'left' : index === 2 ? 'right' : 'up'} delay={index * 120}>
                  <article className={`min-h-[220px] border-b border-border py-5 md:border-b-0 md:border-l md:px-6 md:py-2 ${index === 0 ? 'md:border-l-0 md:pl-0' : ''}`}>
                    <div className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><Icon size={19} strokeWidth={1.8} /></div>
                    <h3 className="mt-8 text-2xl font-medium tracking-[-.03em]">{title}</h3>
                    <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section id="session" className="scroll-mt-20 bg-secondary/50">
          <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:py-28">
            <ScrollReveal><LearningDialogue /></ScrollReveal>
            <ScrollReveal className="max-w-[500px]">
              <h2 className="text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-.045em]">Хорошая подсказка оставляет место для ответа.</h2>
              <p className="mt-5 text-base leading-[1.7] text-muted-foreground">В примере помощник объясняет фотосинтез и задаёт вопрос, чтобы ученик сам назвал процесс. Нажмите кнопку в демо, чтобы показать пример ответа.</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground"><Check className="text-primary" size={17} /> Диалог создан для демонстрации концепции</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-secondary-foreground text-primary-foreground">
          <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center">
            <div className="max-w-[700px]">
              <h2 className="text-[clamp(2.5rem,5.6vw,5rem)] font-medium leading-[.98] tracking-[-.045em]">Начните с того,<br className="hidden sm:block" /> что хочется понять.</h2>
              <p className="mt-4 max-w-[530px] text-base leading-relaxed text-primary-foreground/75">Создайте аккаунт в fest.</p>
            </div>
            <Link className="inline-flex min-h-[50px] shrink-0 items-center gap-3 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground transition-[transform] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" to="/signup">Создать аккаунт <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>

      <footer className="bg-background text-muted-foreground">
        <div className="mx-auto flex min-h-[78px] w-full max-w-[1240px] flex-col justify-between gap-4 border-t border-border px-5 py-6 text-sm sm:flex-row sm:items-center sm:px-8">
          <a className="inline-flex min-h-11 w-fit items-center gap-2.5 rounded-md font-semibold tracking-[-.04em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" href="#top"><span className="grid size-[25px] place-items-center rounded-md bg-accent text-[13px] font-semibold text-accent-foreground">f</span><span>fest<span className="text-primary">.</span></span></a>
          <p className="text-xs">Демонстрационная концепция ИИ в обучении.</p>
          <div className="flex items-center gap-5"><Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" to="/login">Войти</Link><Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" to="/signup">Регистрация</Link></div>
        </div>
      </footer>
    </div>
  );
}
