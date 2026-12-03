import { BookOpen, ChartNoAxesCombined, LayoutDashboard, Library, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { DashboardProfilePopover } from './DashboardProfilePopover';

const navigation = [
  { label: 'Обзор', href: '#overview', icon: LayoutDashboard },
  { label: 'Мои темы', href: '#my-learning', icon: BookOpen },
  { label: 'Активность', href: '#weekly-progress', icon: ChartNoAxesCombined },
  { label: 'Занятия', href: '#recent-sessions', icon: Library },
] as const;

type DashboardSidebarProps = { email: string };

export function DashboardSidebar({ email }: DashboardSidebarProps) {
  const location = useLocation();
  const activeHref = location.pathname === '/dashboard' ? location.hash || '#overview' : '';

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="h-16 shrink-0 flex-row items-center px-4 py-0">
        <Link className="flex min-h-10 items-center gap-3 rounded-md px-1 font-semibold tracking-[-.04em] text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" to="/" aria-label="fest — на главную">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sm text-sidebar-primary-foreground">f</span>
          <span className="text-lg group-data-[collapsible=icon]:hidden">fest<span className="text-primary">.</span></span>
        </Link>
      </SidebarHeader>
      <SidebarSeparator className="mx-0" />
      <SidebarContent>
        <SidebarGroup className="pt-5">
          <SidebarGroupLabel>Обучение</SidebarGroupLabel>
          <SidebarGroupContent>
            <nav aria-label="Основная навигация">
              <SidebarMenu>
                {navigation.map(({ label, href, icon: Icon }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      render={<a href={href} aria-current={href === activeHref ? 'page' : undefined} />}
                      isActive={href === activeHref}
                      tooltip={label}
                    >
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Ваше пространство</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/55 p-3 group-data-[collapsible=icon]:hidden">
              <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-foreground"><Sparkles size={15} /></span>
              <p className="mt-3 text-xs font-semibold text-sidebar-foreground">Учитесь в своём темпе</p>
              <p className="mt-1 text-xs leading-relaxed text-sidebar-foreground/70">Возвращайтесь к вопросу, когда будете готовы.</p>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator className="mx-0" />
      <SidebarFooter className="px-3 py-3">
        <DashboardProfilePopover email={email} placement="sidebar" />
      </SidebarFooter>
    </Sidebar>
  );
}
