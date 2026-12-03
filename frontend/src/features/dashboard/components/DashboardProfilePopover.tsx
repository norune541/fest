import { useState } from 'react';
import { LogOut, UserRound } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';

type DashboardProfilePopoverProps = {
  email: string;
  placement?: 'header' | 'sidebar';
};

export function DashboardProfilePopover({ email, placement = 'header' }: DashboardProfilePopoverProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const initial = email.slice(0, 1).toLocaleUpperCase('ru') || 'У';
  const inSidebar = placement === 'sidebar';

  function signOut() {
    localStorage.removeItem('fest_access_token');
    queryClient.clear();
    navigate('/', { replace: true });
  }

  return (
    <>
      <Popover>
        <PopoverTrigger
          aria-label={`Профиль ${email}`}
          render={
            <Button
              className={inSidebar
                ? 'h-auto min-w-0 w-full justify-start gap-2 rounded-lg p-1.5 text-sidebar-foreground cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0'
                : 'size-9 rounded-full p-0 cursor-pointer'}
              variant="ghost"
            />
          }
        >
          <Avatar className={inSidebar ? 'size-9 rounded-lg' : 'size-9'}>
            <AvatarFallback className={inSidebar ? 'rounded-lg bg-sidebar-accent text-sidebar-accent-foreground' : 'bg-primary/10 text-primary'}>
              {initial}
            </AvatarFallback>
          </Avatar>
          {inSidebar && (
            <span className="min-w-0 flex-1 text-left group-data-[collapsible=icon]:hidden">
              <span className="block truncate text-xs font-medium">{email}</span>
              <span className="mt-0.5 block text-[11px] text-sidebar-foreground/65">Ученик</span>
            </span>
          )}
        </PopoverTrigger>
        <PopoverContent align={inSidebar ? 'start' : 'end'} className="w-72" side={inSidebar ? 'top' : 'bottom'}>
          <PopoverHeader className="flex-row items-center gap-3 p-1">
            <Avatar className="size-10">
              <AvatarFallback className="bg-primary/10 text-primary">{initial}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <PopoverTitle>Профиль</PopoverTitle>
              <PopoverDescription className="truncate">{email}</PopoverDescription>
            </div>
          </PopoverHeader>
          <div className="flex flex-col gap-2">
            <Separator />
            <Button className="w-full justify-start cursor-pointer" onClick={() => setConfirmOpen(true)} variant="ghost">
              <LogOut data-icon="inline-start" />
              Выйти из аккаунта
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      <AlertDialog onOpenChange={setConfirmOpen} open={confirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="mb-1 grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground" aria-hidden="true">
              <UserRound />
            </div>
            <AlertDialogTitle>Выйти из аккаунта?</AlertDialogTitle>
            <AlertDialogDescription>Вы сможете войти снова в любое время.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setConfirmOpen(false)}>Отмена</AlertDialogCancel>
            <AlertDialogAction onClick={signOut} variant="destructive">Выйти</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
