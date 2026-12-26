'use client';

import { useGlobalStore } from '@/lib/store';
import { cn } from '@/lib/utils';

import type { ReactNode } from 'react';

const NavPanel = ({ children }: { children: ReactNode }): React.JSX.Element => {
  const isNavOpen = useGlobalStore((store) => store.isNavOpen);
  const closeNav = useGlobalStore((store) => store.closeNav);

  return (
    <>
      <nav
        id='main-navigation'
        onClick={(event): void => {
          if (event.target instanceof Element && event.target.closest('a')) {
            closeNav();
          }
        }}
        onKeyDown={(event): void => {
          if (isNavOpen && event.key === 'Escape') {
            closeNav();
            document.getElementById('navigation-toggle')?.focus();
          }
        }}
        className={cn(
          `fixed bottom-0 z-30 flex h-[calc(100dvh-56px)] w-[240px] min-w-[240px] flex-col justify-between overflow-auto border-r-[1px] border-darkBlue bg-white text-darkBlue transition-[transform,visibility] duration-300 dark:border-white dark:bg-darkBlue dark:text-white md:visible md:relative md:mt-14 md:-translate-x-[0] smallHeight:text-xs ${
            isNavOpen ? `-translate-x-[0]` : `invisible -translate-x-[240px]`
          }`,
        )}
      >
        {children}
      </nav>
      <div
        className={cn(
          `bottom-0 z-20 h-[calc(100dvh-56px)] w-full bg-darkBlue/60 backdrop-blur-sm md:hidden
          ${isNavOpen ? 'fixed' : 'hidden'}`,
        )}
        onClick={() => closeNav()}
      />
    </>
  );
};

export default NavPanel;
