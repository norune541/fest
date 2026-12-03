import { useState } from 'react';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import { ArrowRight, BookOpen, CalendarDays, Check, Clock3, Flame, Play, Sparkles, Target, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useCurrentUser } from '@/features/auth/hooks/auth/useCurrentUser';
import { DashboardSidebar } from '../components/DashboardSidebar';
import { DashboardProfilePopover } from '../components/DashboardProfilePopover';
import { activityByPeriod, courseProgress, overviewMetrics, recentSessions, weeklyGoal, type ActivityPeriod } from '../data/overviewData';

const chartConfig = {
  minutes: { label: 'Минуты занятий', color: 'var(--chart-1)' },
} satisfies ChartConfig;

const metricIcons = {
  clock: Clock3,
  sessions: BookOpen,
  streak: Flame,
} as const;

const periods: { id: ActivityPeriod; label: string }[] = [
  { id: 'week', label: '7 дней' },
  { id: 'month', label: '4 недели' },
];

export function DashboardOverviewPage() {
  const [period, setPeriod] = useState<ActivityPeriod>('week');
  const currentUser = useCurrentUser();
  const email = currentUser.data?.email ?? '';
  const chartData = activityByPeriod[period];

  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen>
        <DashboardSidebar email={email} />
        <SidebarInset>
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/70 bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
            <SidebarTrigger aria-label="Открыть или свернуть меню" />
            <div className="hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
            <span className="text-sm text-muted-foreground">Моё обучение</span>
            <div className="ml-auto flex items-center gap-3">
              <Badge className="hidden gap-1.5 sm:inline-flex" variant="secondary"><Sparkles aria-hidden="true" /> Демо-данные</Badge>
              <DashboardProfilePopover email={email} />
            </div>
          </header>

          <main id="overview" className="mx-auto w-full max-w-[1480px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-10">
            <section aria-labelledby="dashboard-title">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-primary">Ваш учебный ритм</p>
                  <h1 id="dashboard-title" className="mt-1 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Обзор</h1>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">Короткий взгляд на прогресс и следующий шаг.</p>
                </div>
                <p className="inline-flex items-center gap-2 pb-1 text-xs text-muted-foreground"><CalendarDays size={15} aria-hidden="true" /> Неделя · 24–30 ноября</p>
              </div>

              <Card className="mt-7 overflow-hidden border-0 bg-primary text-primary-foreground shadow-sm">
                <CardContent className="flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-center sm:p-7 lg:p-8">
                  <div className="max-w-2xl">
                    <Badge className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/10" variant="outline"><Play aria-hidden="true" /> Точка продолжения</Badge>
                    <h2 className="mt-4 text-2xl font-semibold tracking-[-.035em] sm:text-3xl">Клетка и энергия</h2>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">Биология · урок 04. Вернитесь к примеру учебного диалога и попробуйте ответить своими словами.</p>
                  </div>
                  <Button className="h-11 shrink-0 rounded-lg bg-background px-4 text-foreground hover:bg-background/90" nativeButton={false} render={<Link to="/#top" />}>Открыть пример <ArrowRight aria-hidden="true" /></Button>
                </CardContent>
                <div className="h-1 w-full bg-primary-foreground/10"><span aria-hidden="true" className="block h-full w-[56%] bg-accent" /></div>
              </Card>
            </section>

            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Показатели обучения">
              {overviewMetrics.map((metric) => {
                const Icon = metricIcons[metric.icon];
                return (
                  <Card className="min-w-0 transition-colors hover:ring-foreground/15" key={metric.label}>
                    <CardContent className="flex items-start justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
                        <p className="mt-2 text-2xl font-semibold tracking-[-.035em] tabular-nums">{metric.value}</p>
                        <p className="mt-1.5 text-xs text-muted-foreground">{metric.detail}</p>
                      </div>
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${metric.icon === 'streak' ? 'bg-accent text-accent-foreground' : 'bg-primary/8 text-primary'}`}><Icon size={18} aria-hidden="true" /></span>
                    </CardContent>
                  </Card>
                );
              })}
            </section>

            <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.85fr)]">
              <Card id="weekly-progress" className="scroll-mt-24">
                <CardHeader className="gap-2 sm:grid-cols-[1fr_auto]">
                  <div>
                    <h2 className="font-heading text-lg leading-snug font-medium">Ритм занятий</h2>
                    <CardDescription className="mt-1">Минуты, которые вы посвятили учёбе</CardDescription>
                  </div>
                  <CardAction>
                    <div className="inline-flex rounded-lg bg-muted p-1" aria-label="Период активности">
                      {periods.map((item) => (
                        <Button aria-pressed={period === item.id} className="h-7 px-2.5 text-xs aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm" key={item.id} onClick={() => setPeriod(item.id)} size="sm" variant="ghost">{item.label}</Button>
                      ))}
                    </div>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <ChartContainer aria-label={`График учебной активности за ${period === 'week' ? '7 дней' : '4 недели'}`} className="h-[230px] w-full aspect-auto sm:h-[260px]" config={chartConfig}>
                    <AreaChart accessibilityLayer data={chartData} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
                      <defs>
                        <linearGradient id="studyMinutesFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="var(--color-minutes)" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="var(--color-minutes)" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} strokeDasharray="3 4" />
                      <XAxis axisLine={false} dataKey="label" tickLine={false} tickMargin={10} />
                      <ChartTooltip content={<ChartTooltipContent formatter={(value) => [`${value} мин`, 'Учёба']} />} cursor={false} />
                      <Area dataKey="minutes" fill="url(#studyMinutesFill)" stroke="var(--color-minutes)" strokeWidth={2.5} type="monotone" activeDot={{ r: 5, strokeWidth: 0 }} />
                    </AreaChart>
                  </ChartContainer>
                  <div className="mt-1 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                    <span>Всего за период</span>
                    <strong className="font-semibold text-foreground">{period === 'week' ? '4 ч 30 мин' : '11 ч 58 мин'}</strong>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="flex items-center gap-2 font-heading text-lg leading-snug font-medium"><Target className="size-4 text-primary" aria-hidden="true" />Цель недели</h2>
                  <CardDescription>Небольшие регулярные шаги складываются в привычку.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-semibold tracking-[-.05em] tabular-nums">{weeklyGoal.completed}</span>
                    <span className="pb-1 text-sm text-muted-foreground">из {weeklyGoal.target} занятий</span>
                  </div>
                  <Progress className="mt-5 gap-0 [&_[data-slot=progress-indicator]]:bg-accent" value={(weeklyGoal.completed / weeklyGoal.target) * 100}>
                    <ProgressLabel className="sr-only">{weeklyGoal.label}</ProgressLabel>
                    <ProgressValue className="sr-only" />
                  </Progress>
                  <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>Ещё {weeklyGoal.target - weeklyGoal.completed} до цели</span><span>{Math.round((weeklyGoal.completed / weeklyGoal.target) * 100)}%</span></div>
                  <div className="mt-6 rounded-xl bg-muted/70 p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-background text-primary"><Timer size={17} aria-hidden="true" /></span>
                      <div>
                        <p className="text-sm font-medium">Есть 10 минут?</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Можно повторить одну тему или начать короткую практику.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <section id="my-learning" className="mt-8 scroll-mt-24" aria-labelledby="courses-title">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <h2 id="courses-title" className="text-xl font-semibold tracking-[-.03em]">Мои темы</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Продолжайте с того места, где остановились.</p>
                </div>
                <Badge className="hidden sm:inline-flex" variant="outline">Пример прогресса</Badge>
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                {courseProgress.length === 0 ? (
                  <Card className="lg:col-span-3">
                    <CardContent className="flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
                      <div><h3 className="font-semibold">Выберите первую тему</h3><p className="mt-1 text-sm text-muted-foreground">Откройте учебный пример и найдите вопрос, с которого хочется начать.</p></div>
                      <Button className="shrink-0" nativeButton={false} render={<Link to="/#top" />} variant="outline">Посмотреть пример <ArrowRight /></Button>
                    </CardContent>
                  </Card>
                ) : courseProgress.map((course) => {
                  const percent = course.total > 0 ? Math.round((course.completed / course.total) * 100) : 0;
                  return (
                    <Card key={course.id}>
                      <CardHeader className="grid-cols-[1fr_auto]">
                        <div>
                          <Badge variant="secondary">{course.subject}</Badge>
                          <h3 className="mt-3 text-sm font-semibold leading-snug">{course.title}</h3>
                        </div>
                        <CardAction><Badge variant="outline">В процессе</Badge></CardAction>
                      </CardHeader>
                      <CardContent>
                        <Progress className="gap-2" value={percent}>
                          <div className="flex w-full items-center justify-between">
                            <ProgressLabel className="text-xs text-muted-foreground">{course.completed} из {course.total} уроков</ProgressLabel>
                            <ProgressValue className="text-xs">{() => `${percent}%`}</ProgressValue>
                          </div>
                        </Progress>
                        <div className="mt-4 flex items-start justify-between gap-3 border-t border-border pt-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[.06em] text-muted-foreground">Далее</p>
                            <p className="mt-1 truncate text-sm">{course.next}</p>
                          </div>
                          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            <section id="recent-sessions" className="mt-8 scroll-mt-24" aria-labelledby="sessions-title">
              <Card>
                <CardHeader className="grid-cols-[1fr_auto]">
                  <div>
                    <h2 id="sessions-title" className="font-heading text-lg leading-snug font-medium">Недавние занятия</h2>
                    <CardDescription className="mt-1">Последние шаги в вашем учебном ритме</CardDescription>
                  </div>
                  <CardAction><Button className="text-muted-foreground" nativeButton={false} render={<a href="#my-learning" />} size="sm" variant="ghost">К темам <ArrowRight /></Button></CardAction>
                </CardHeader>
                <CardContent className="px-0">
                  {recentSessions.length === 0 ? (
                    <div className="px-5 py-8 text-center">
                      <p className="font-medium">Здесь появятся ваши занятия</p>
                      <p className="mt-1 text-sm text-muted-foreground">Начните с демонстрационного учебного диалога.</p>
                      <Button className="mt-4" nativeButton={false} render={<Link to="/#top" />} size="sm" variant="outline">Открыть пример <ArrowRight /></Button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-border" aria-label="Список недавних занятий">
                      {recentSessions.map((session) => (
                        <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-6" key={session.id}>
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground"><BookOpen size={16} aria-hidden="true" /></span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{session.title}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{session.subject} · {session.date}</p>
                          </div>
                          <span className="hidden items-center gap-1.5 text-xs text-primary sm:inline-flex"><Check size={13} aria-hidden="true" />{session.status}</span>
                          <span className="inline-flex items-center gap-1 text-xs tabular-nums text-muted-foreground"><Clock3 size={13} aria-hidden="true" />{session.duration}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </section>
            <p className="mt-6 text-center text-xs text-muted-foreground">Показаны демонстрационные учебные данные. Они не сохраняются в профиле.</p>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
