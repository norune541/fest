export type ActivityPeriod = 'week' | 'month';

export const overviewMetrics = [
  { label: 'Время за неделю', value: '4 ч 30 мин', detail: '+30 мин к прошлой неделе', icon: 'clock' },
  { label: 'Занятия', value: '4 из 6', detail: 'цель на эту неделю', icon: 'sessions' },
  { label: 'Серия занятий', value: '5 дней', detail: 'самая длинная — 9 дней', icon: 'streak' },
] as const;

export const activityByPeriod = {
  week: [
    { label: 'Пн', minutes: 28 },
    { label: 'Вт', minutes: 42 },
    { label: 'Ср', minutes: 35 },
    { label: 'Чт', minutes: 58 },
    { label: 'Пт', minutes: 44 },
    { label: 'Сб', minutes: 25 },
    { label: 'Вс', minutes: 38 },
  ],
  month: [
    { label: '1 нед.', minutes: 142 },
    { label: '2 нед.', minutes: 185 },
    { label: '3 нед.', minutes: 161 },
    { label: '4 нед.', minutes: 230 },
  ],
} satisfies Record<ActivityPeriod, { label: string; minutes: number }[]>;

export type CourseProgressItem = {
  id: string;
  title: string;
  subject: string;
  completed: number;
  total: number;
  next: string;
};

export const courseProgress: CourseProgressItem[] = [
  { id: 'biology', title: 'Клетка и энергия', subject: 'Биология', completed: 4, total: 8, next: 'Как клетка получает энергию' },
  { id: 'math', title: 'Проценты вокруг нас', subject: 'Математика', completed: 3, total: 6, next: 'Скидки и исходная цена' },
  { id: 'english', title: 'Истории о прошлом', subject: 'Английский', completed: 2, total: 5, next: 'Past Simple: вопросы' },
];

export type RecentSession = {
  id: string;
  subject: string;
  title: string;
  date: string;
  duration: string;
  status: string;
};

export const recentSessions: RecentSession[] = [
  { id: 's1', subject: 'Биология', title: 'Клетка и энергия', date: 'Сегодня, 10:24', duration: '18 мин', status: 'Завершено' },
  { id: 's2', subject: 'Математика', title: 'Проценты и скидки', date: 'Вчера, 17:40', duration: '24 мин', status: 'Завершено' },
  { id: 's3', subject: 'Английский', title: 'Past Simple', date: 'Вт, 16:15', duration: '12 мин', status: 'Завершено' },
];

export const weeklyGoal = { completed: 4, target: 6, label: 'занятия на этой неделе' } as const;
