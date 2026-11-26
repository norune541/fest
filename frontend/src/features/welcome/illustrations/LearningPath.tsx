import { ArrowUpRight, BrainCircuit, Check, MessageCircle, PencilLine } from 'lucide-react';

export function LearningPath() {
  return (
    <div className="relative min-h-[390px] overflow-hidden rounded-xl border border-border bg-secondary/35 max-sm:min-h-[300px]" role="img" aria-label="Схема учебного цикла: вопрос, подсказка, практика">
      <svg className="absolute inset-0 size-full" viewBox="0 0 700 430" fill="none" aria-hidden="true">
        <path className="stroke-muted-foreground/50" strokeWidth="2" strokeLinecap="round" d="M138 164C225 164 224 285 330 285C436 285 421 146 555 146" />
        <path className="stroke-primary" strokeWidth="2" strokeLinecap="round" d="M563 185C559 354 420 376 332 348" />
        <circle className="fill-accent stroke-primary" strokeWidth="2" cx="330" cy="285" r="6" />
        <circle className="fill-secondary-foreground stroke-secondary-foreground" strokeWidth="2" cx="555" cy="146" r="6" />
      </svg>
      <div className="absolute left-[5%] top-[29%] flex w-40 flex-col items-start rounded-lg border border-border bg-card p-3 shadow-sm max-sm:left-[3%] max-sm:w-[126px] max-sm:p-2.5"><span className="grid size-8 place-items-center rounded-lg bg-secondary text-secondary-foreground"><MessageCircle size={18} /></span><small className="mt-3 font-mono text-[8px] tracking-[.09em] text-muted-foreground">УЧЕНИК</small><strong className="mt-1 text-xs font-semibold max-sm:text-[10px]">Задаёт вопрос</strong><span className="mt-2 rounded-sm bg-muted px-1.5 py-1 text-[8px] text-muted-foreground">«Почему?»</span></div>
      <div className="absolute right-[5%] top-[14%] flex w-40 flex-col items-start rounded-lg border border-border bg-card p-3 shadow-sm max-sm:right-[3%] max-sm:w-[126px] max-sm:p-2.5"><span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground"><BrainCircuit size={18} /></span><small className="mt-3 font-mono text-[8px] tracking-[.09em] text-muted-foreground">ИИ-ПОМОЩНИК</small><strong className="mt-1 text-xs font-semibold max-sm:text-[10px]">Объясняет идею</strong><span className="mt-2 rounded-sm bg-muted px-1.5 py-1 text-[8px] text-muted-foreground">подсказка</span></div>
      <div className="absolute bottom-[9%] right-[10%] flex w-40 flex-col items-start rounded-lg border border-border bg-card p-3 shadow-sm max-sm:bottom-[7%] max-sm:right-[5%] max-sm:w-[126px] max-sm:p-2.5"><span className="grid size-8 place-items-center rounded-lg bg-secondary text-secondary-foreground"><PencilLine size={18} /></span><small className="mt-3 font-mono text-[8px] tracking-[.09em] text-muted-foreground">ПРАКТИКА</small><strong className="mt-1 text-xs font-semibold max-sm:text-[10px]">Ученик пробует</strong><span className="mt-2 rounded-sm bg-muted px-1.5 py-1 text-[8px] text-muted-foreground">своими словами</span></div>
      <div className="absolute left-[42%] top-[55%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center max-sm:left-[38%]"><span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground"><Check size={19} /></span><strong className="mt-2 text-[11px] font-semibold max-sm:text-[9px]">Понимание</strong><small className="mt-1 text-[8px] text-muted-foreground max-sm:max-w-[74px] max-sm:text-center">рождается в процессе</small></div>
      <span className="absolute bottom-[10%] left-[8%] inline-flex items-center gap-1.5 text-[9px] text-muted-foreground max-sm:bottom-[8%] max-sm:left-[4%] max-sm:text-[7px]"><ArrowUpRight size={13} /> следующий вопрос</span>
    </div>
  );
}
