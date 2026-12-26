'use client';

import { useTranslations } from 'next-intl';

import { navLinks } from '@/constants/nav-links';
import { usePathname, Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const NavLinksTop = (): React.JSX.Element => {
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  return (
    <div>
      <ul className='flex flex-col p-6'>
        {navLinks.map((link) => {
          return (
            <li key={link.url}>
              <Link
                href={link.url}
                aria-current={pathname === link.url ? 'page' : undefined}
                className={cn(
                  `flex w-full items-center py-4 transition-colors duration-300 first-letter:uppercase hover:text-lightBlue xSmallHeight:py-2 ${
                    pathname === link.url ? 'text-lightBlue' : ''
                  }`,
                )}
              >
                <span className='pr-3'>{link.icon}</span>
                <span>{t(link.nameKey)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default NavLinksTop;
