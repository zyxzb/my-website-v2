import { connection } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { Suspense } from 'react';

import GalleryLoading from '@/app/components/GalleryLoading';
import GalleryServer from '@/app/components/GalleryServer';
import Small from '@/app/components/Small';

const ProjectsPage = async (): Promise<React.JSX.Element> => {
  await connection();
  const t = await getTranslations('ProjectsPage');

  return (
    <div>
      <Small>{t('title')}</Small>
      <Suspense fallback={<GalleryLoading />}>
        <GalleryServer />
      </Suspense>
    </div>
  );
};

export default ProjectsPage;
