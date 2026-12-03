import { ArrowRight, BookOpen, ChevronDown, Circle, Lightbulb, MessageCircle } from 'lucide-react';
import type { KeyboardEvent } from 'react';

type Lesson = {
  id: string;
  label: string;
  unit: string;
  title: string;
  question: string;
  answer: string;
  next: string;
  progress: number;
};

type StudySessionPreviewProps = {
  activeTab: string;
  onTabChange: (id: 'biology' | 'math' | 'language') => void;
  activeLesson: Lesson;
  compact?: boolean;
};

const lessons = [
  { id: 'biology', label: 'Биология' },
  { id: 'math', label: 'Математика' },
  { id: 'language', label: 'Английский' },
] as const;

export function StudySessionPreview({ activeTab, onTabChange, activeLesson, compact = false }: StudySessionPreviewProps) {
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = lessons.findIndex((lesson) => lesson.id === activeTab);
    const nextIndex = event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? (currentIndex + 1) % lessons.length
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? (currentIndex - 1 + lessons.length) % lessons.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? lessons.length - 1
            : -1;

    if (nextIndex < 0) return;

    event.preventDefault();
    const nextLesson = lessons[nextIndex];
    onTabChange(nextLesson.id);
    document.getElementById(`lesson-tab-${nextLesson.id}`)?.focus();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-primary-foreground/15 bg-secondary-foreground text-primary-foreground shadow-lg">
      <div className="flex min-h-12 items-center justify-between gap-2 border-b border-primary-foreground/10 bg-secondary-foreground/90 px-4">
        <div className="flex gap-1.5" aria-hidden="true"><Circle className="size-2 fill-primary text-primary" /><Circle className="size-2 fill-primary text-primary" /><Circle className="size-2 fill-primary text-primary" /></div>
        <div className="inline-flex items-center gap-2 text-[11px] text-primary-foreground/75"><BookOpen className="size-3.5 text-accent" /><span>Пример учебной сессии</span><ChevronDown className="size-3" /></div>
        <span className="rounded border border-accent/40 px-1.5 py-1 font-mono text-[10px] tracking-[.08em] text-accent">ДЕМО</span>
      </div>
      <div className="grid min-h-[348px] grid-cols-[175px_minmax(0,1fr)] max-md:min-h-0 max-md:grid-cols-1">
        <div className="flex flex-col border-r border-primary-foreground/10 bg-secondary-foreground/80 p-3.5 max-md:grid max-md:grid-cols-3 max-md:gap-1 max-md:border-r-0 max-md:border-b max-md:p-2.5" role="tablist" aria-label="Выберите тему для демонстрации">
          <span className={`mb-3 ml-1.5 font-mono text-[10px] tracking-[.08em] text-primary-foreground/65 max-md:hidden ${compact ? 'hidden' : ''}`}>МОИ ТЕМЫ</span>
          {lessons.map((lesson) => <button aria-selected={activeTab === lesson.id} className={`flex min-h-11 items-center gap-2 rounded px-2 text-left text-xs text-primary-foreground/75 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:justify-center max-md:gap-1 max-md:px-1 ${activeTab === lesson.id ? 'bg-primary-foreground/10 text-primary-foreground' : ''}`} id={`lesson-tab-${lesson.id}`} key={lesson.id} onClick={() => onTabChange(lesson.id)} onKeyDown={handleTabKeyDown} role="tab" type="button" aria-controls="lesson-panel" tabIndex={activeTab === lesson.id ? 0 : -1}><span aria-hidden="true" className={`size-[7px] shrink-0 rounded-sm ${lesson.id === 'biology' ? 'bg-primary' : lesson.id === 'math' ? 'bg-accent' : 'bg-secondary'}`} />{lesson.label}</button>)}
        </div>
        <div className="min-w-0 px-[clamp(16px,2.6vw,31px)] pb-[18px] pt-6 max-md:px-4 max-md:pb-4 max-md:pt-[18px]" id="lesson-panel" role="tabpanel" aria-labelledby={`lesson-tab-${activeTab}`}>
          <div className="flex items-center justify-between text-xs font-semibold text-secondary"><span>{activeLesson.unit}</span><span className="font-mono text-[10px] tracking-[.08em] text-primary-foreground/65">ПРИМЕР УРОКА</span></div>
          <h3 className="mt-3 max-w-[420px] text-[clamp(19px,2.3vw,28px)] font-medium leading-[1.16] tracking-[-.045em] text-primary-foreground max-md:text-[clamp(20px,6vw,27px)]">{activeLesson.title}</h3>
          <div className="my-5 h-[3px] bg-primary-foreground/10"><span className="welcome-progress block h-full origin-left bg-accent" style={{ transform: `scaleX(${activeLesson.progress})` }} /></div>
          <div key={`${activeTab}-question`} className="welcome-panel-enter-from-right mb-2.5 flex items-start gap-2.5"><span className="grid size-[26px] shrink-0 place-items-center rounded-md border border-primary-foreground/15 text-secondary"><MessageCircle size={15} /></span><div className="min-w-0"><span className="font-mono text-[10px] tracking-[.08em] text-primary-foreground/65">ВОПРОС УЧЕНИКА</span><p className="mt-1 text-[13px] leading-snug text-primary-foreground">{activeLesson.question}</p></div></div>
          <div key={`${activeTab}-hint`} className="welcome-panel-enter-from-left ml-9 rounded-md border border-accent/20 bg-accent/[.07] p-3 max-md:ml-0"><div className="flex items-center gap-2"><span className="grid size-[21px] place-items-center rounded-md bg-accent/15 text-accent"><Lightbulb size={14} /></span><b className="text-xs font-semibold">Подсказка ИИ</b><small className="ml-auto text-[10px] text-primary-foreground/65">по теме урока</small></div><p className="mt-2 text-[13px] leading-relaxed text-primary-foreground/85">{activeLesson.answer}</p></div>
          <p key={`${activeTab}-next`} className="welcome-panel-enter-from-right welcome-panel-enter-delay-2 ml-9 mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-primary-foreground/80 max-md:ml-0"><ArrowRight aria-hidden="true" className="mt-0.5 size-3 shrink-0 text-accent" />{activeLesson.next}</p>
        </div>
      </div>
    </div>
  );
}
