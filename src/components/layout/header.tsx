'use client';

import { MobileNav } from './mobile-nav';
import { UserMenu } from './user-menu';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useLogout } from '@/features/auth/hooks/use-auth';

export function Header() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/50 bg-background/80 px-4 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-3">
        <MobileNav />
        <div className="hidden lg:block">
          <h2 className="text-sm font-medium text-muted-foreground">
            Order Management System
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => logout()}
          disabled={isPending}
          className="text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <LogOut className="mr-2 h-4 w-4" />
          {isPending ? 'Logging out...' : 'Logout'}
        </Button>
        <Separator orientation="vertical" className="mx-1 h-6 hidden md:block" />
        <UserMenu />
      </div>
    </header>
  );
}
