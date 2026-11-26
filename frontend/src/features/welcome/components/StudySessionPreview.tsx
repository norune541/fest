import { ArrowRight, BookOpen, Check, ChevronDown, Circle, Lightbulb, MessageCircle, Play } from 'lucide-react';

type Lesson = {
  id: string;
  label: string;
  unit: string;
  title: string;
  question: string;
  answer: string;
  next: string;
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
  return (
    <div className="overflow-hidden rounded-xl border border-primary-foreground/15 bg-secondary-foreground text-primary-foreground shadow-lg">
      <div className="flex h-12 items-center justify-between border-b border-primary-foreground/10 bg-secondary-foreground/90 px-4">
        <div className="flex gap-1.5" aria-hidden="true"><Circle className="size-2 fill-primary text-primary" /><Circle className="size-2 fill-primary text-primary" /><Circle className="size-2 fill-primary text-primary" /></div>
        <div className="inline-flex items-center gap-2 text-[11px] text-primary-foreground/75"><BookOpen className="size-3.5 text-accent" /><span>Моя учебная студия</span><ChevronDown className="size-3" /></div>
        <span className="rounded border border-accent/40 px-1.5 py-1 font-mono text-[8px] tracking-[.12em] text-accent">ДЕМО</span>
      </div>
      <div className="grid min-h-[376px] grid-cols-[175px_minmax(0,1fr)] max-md:min-h-0 max-md:grid-cols-1">
        <aside className="flex flex-col border-r border-primary-foreground/10 bg-secondary-foreground/80 p-3.5 max-md:grid max-md:grid-cols-3 max-md:gap-1 max-md:border-r-0 max-md:border-b max-md:p-2.5" aria-label="Пример выбора темы">
          <span className={`mb-3 ml-1.5 font-mono text-[8px] tracking-[.12em] text-muted-foreground max-md:hidden ${compact ? 'hidden' : ''}`}>МОИ ТЕМЫ</span>
          {lessons.map((lesson) => <button className={`flex min-h-[38px] items-center gap-2 rounded px-2 text-left text-[10px] text-primary-foreground/75 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-md:min-h-[34px] max-md:justify-center max-md:gap-1 max-md:px-1 max-md:text-[9px] ${activeTab === lesson.id ? 'bg-primary-foreground/10 text-primary-foreground' : ''}`} key={lesson.id} onClick={() => onTabChange(lesson.id)} type="button"><span className={`size-[7px] shrink-0 rounded-sm ${lesson.id === 'biology' ? 'bg-primary' : lesson.id === 'math' ? 'bg-accent' : 'bg-secondary'}`} />{lesson.label}<ArrowRight className="ml-auto size-3 opacity-50 max-md:hidden" /></button>)}
          <div className={`mt-auto flex items-start gap-2 border-t border-primary-foreground/10 px-1 pt-4 max-md:hidden ${compact ? 'hidden' : ''}`}><span className="grid size-[18px] place-items-center rounded-full bg-accent/15 text-accent"><Check size={12} /></span><div><strong className="block text-[9px] font-semibold">Ваш темп</strong><small className="mt-1 block text-[8px] leading-snug text-muted-foreground">Выбирайте тему для демо</small></div></div>
        </aside>
        <div className="min-w-0 px-[clamp(16px,2.6vw,31px)] pb-[18px] pt-6 max-md:px-4 max-md:pb-4 max-md:pt-[18px]">
          <div className="flex items-center justify-between text-[10px] font-semibold text-secondary"><span>{activeLesson.unit}</span><span className="font-mono text-[8px] tracking-[.12em] text-muted-foreground">ПРИМЕР УРОКА</span></div>
          <h2 className="mt-3 max-w-[420px] text-[clamp(19px,2.3vw,28px)] font-medium leading-[1.16] tracking-[-.045em] text-primary-foreground max-md:text-[clamp(20px,6vw,27px)]">{activeLesson.title}</h2>
          <div className="my-5 h-[3px] bg-primary-foreground/10"><span className="block h-full w-[42%] bg-accent" /></div>
          <div className="mb-2.5 flex items-start gap-2.5"><span className="grid size-[26px] shrink-0 place-items-center rounded-md border border-primary-foreground/15 text-secondary"><MessageCircle size={15} /></span><div className="min-w-0"><span className="font-mono text-[8px] tracking-[.09em] text-muted-foreground">ВОПРОС УЧЕНИКА</span><p className="mt-1 text-xs leading-snug text-primary-foreground">{activeLesson.question}</p></div></div>
          <div className="ml-9 rounded-md border border-accent/20 bg-accent/[.07] p-3 max-md:ml-0"><div className="flex items-center gap-2"><span className="grid size-[21px] place-items-center rounded-md bg-accent/15 text-accent"><Lightbulb size={14} /></span><b className="text-[10px] font-semibold">Подсказка ИИ</b><small className="ml-auto text-[8px] text-muted-foreground">по теме урока</small></div><p className="mt-2 text-[10px] leading-relaxed text-primary-foreground/85">{activeLesson.answer}</p></div>
          <button className="ml-9 mt-3 flex min-h-8 items-center gap-2 rounded bg-accent px-2.5 text-[9px] font-semibold text-accent-foreground transition-[gap] hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-md:ml-0" type="button">{activeLesson.next}<Play size={12} /></button>
        </div>
      </div>
    </div>
  );
}
