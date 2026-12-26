'use client';

import { useTranslations } from 'next-intl';

const ProjectsError = ({ retry }: { retry: () => void }): React.JSX.Element => {
  const t = useTranslations('ProjectsPage');

  return (
    <div>
      <p role='alert'>{t('error')}</p>
      <button type='button' className='mt-4 underline' onClick={retry}>
        {t('retry')}
      </button>
    </div>
  );
};

export default ProjectsError;
