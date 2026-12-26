'use client';

import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { IoChevronDownOutline } from 'react-icons/io5';

import { routing } from '@/i18n/routing';

import type { ChangeEvent } from 'react';

const LocalSwitcher = (): React.JSX.Element => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const localActive = useLocale();
  const t = useTranslations('Navigation');

  const onSelectChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    const url: URL = new URL(window.location.href);
    const segments: string[] = url.pathname.split('/');
    segments[1] = event.target.value;
    url.pathname = segments.join('/');

    startTransition((): void => {
      router.replace(`${url.pathname}${url.search}${url.hash}`, {
        scroll: false,
      });
    });
  };

  return (
    <label className='relative inline-flex items-center border'>
      <span className='sr-only'>{t('language')}</span>
      <select
        value={localActive}
        className='appearance-none bg-transparent py-0.5 pl-2 pr-7'
        onChange={onSelectChange}
        disabled={isPending}
      >
        {routing.locales.map((locale: string) => (
          <option key={locale} className='text-darkBlue' value={locale}>
            {locale.toUpperCase()}
          </option>
        ))}
      </select>
      <IoChevronDownOutline
        aria-hidden='true'
        className='pointer-events-none absolute right-2 h-3 w-3'
      />
    </label>
  );
};

export default LocalSwitcher;
