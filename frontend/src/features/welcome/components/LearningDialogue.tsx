import { ArrowRight, BrainCircuit, Check, MessageCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function LearningDialogue() {
  const [answered, setAnswered] = useState(false);

  return (
    <div className="max-w-[570px] overflow-hidden rounded-xl border border-border bg-card shadow-lg" role="group" aria-label="Демонстрационный диалог ученика с ИИ-помощником">
      <div className="flex min-h-[69px] items-center gap-3 border-b border-border px-4 py-3"><span className="grid size-[34px] place-items-center rounded-lg bg-secondary text-primary"><BrainCircuit size={17} /></span><div><strong className="block text-xs font-semibold">Помощник по биологии</strong><small className="mt-1 block text-[10px] text-muted-foreground">Демонстрационный диалог</small></div><span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[.04em] text-muted-foreground"><i className="size-1.5 rounded-full bg-accent" /> УРОК 04</span></div>
      <div className="grid gap-3.5 p-[18px]" aria-live="polite">
        <div className="max-w-[88%] justify-self-end rounded-lg bg-secondary p-3"><span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[.04em] text-secondary-foreground"><MessageCircle size={12} /> ВОПРОС</span><p className="mt-2 text-[13px] leading-relaxed text-foreground">Почему растениям нужен солнечный свет?</p></div>
        <div className="max-w-[88%] justify-self-start rounded-lg border border-border bg-background p-3.5"><span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[.04em] text-primary"><Sparkles size={12} /> ПОДСКАЗКА ИИ</span><p className="mt-2 text-[13px] leading-relaxed text-foreground">Свет помогает растению превращать воду и углекислый газ в питательные вещества. Вспомни: как называется этот процесс?</p><span className="mt-2.5 block border-t border-border pt-2 text-[11px] text-muted-foreground">Попробуй объяснить своими словами</span></div>
        {answered && <div className="max-w-[88%] justify-self-end rounded-lg bg-secondary p-3"><span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[.04em] text-secondary-foreground"><Check size={12} /> МОЯ МЫСЛЬ</span><p className="mt-2 text-[13px] leading-relaxed text-foreground">Это фотосинтез — так растение получает питание.</p></div>}
      </div>
      <div className="mx-[18px] mb-3 flex min-h-[52px] items-center justify-between gap-2.5 rounded-md border border-input px-3 py-1.5 text-xs text-muted-foreground"><span>{answered ? 'Отлично. Теперь попробуй привести пример.' : 'Показать пример ответа'}</span><button className="grid size-11 shrink-0 place-items-center rounded bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" onClick={() => setAnswered((current) => !current)} type="button" aria-label={answered ? 'Сбросить пример ответа' : 'Показать пример ответа'}>{answered ? <Check size={16} /> : <ArrowRight size={16} />}</button></div>
      <p className="px-[18px] pb-3.5 text-[11px] text-muted-foreground">Учебный пример · ответы и диалог созданы для макета</p>
    </div>
  );
}
