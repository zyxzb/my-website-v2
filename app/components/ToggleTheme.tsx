'use client';

import { useTranslations } from 'next-intl';
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5';

import { useThemeStore } from '@/lib/store.theme';

const ToggleTheme = (): React.JSX.Element => {
  const t = useTranslations('Navigation');

  const toggleTheme = useThemeStore((store) => store.setTheme);

  return (
    <button type='button' aria-label={t('theme')} onClick={toggleTheme}>
      <IoSunnyOutline size={20} className='dark:hidden' />
      <IoMoonOutline size={20} className='hidden dark:block' />
    </button>
  );
};

export default ToggleTheme;
