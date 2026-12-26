import { useTranslations } from 'next-intl';

import { iconsSkills } from '@/constants/icons-skills';

const NavSkills = (): React.JSX.Element => {
  const t = useTranslations('Navigation');

  return (
    <div className='smallHeight:hidden'>
      <ul
        className='icons flex flex-wrap gap-3 p-6 text-2xl'
        aria-label={t('skills')}
      >
        {iconsSkills.map((icon) => (
          <li
            key={icon.title}
            className='transition-colors duration-300 hover:text-lightBlue'
            title={icon.title}
          >
            <span aria-hidden='true'>{icon.icon}</span>
            <span className='sr-only'>{icon.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavSkills;
