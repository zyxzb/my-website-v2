import { getTranslations } from 'next-intl/server';

import HomeTextSection from '@/app/components/HomeTextSection';
import Small from '@/app/components/Small';
import TitleAnimationWrapper from '@/app/components/TitleAnimationWrapper';

const HomePage = async (): Promise<React.JSX.Element> => {
  const t = await getTranslations('HomePage');

  return (
    <div>
      <Small>{t('title')}</Small>
      <div className='mx-auto max-w-[800px] text-center'>
        <span className='text-bold my-10 sm:text-xl'>{t('greeting')} 👋</span>
        <TitleAnimationWrapper />
        <HomeTextSection />
      </div>
    </div>
  );
};

export default HomePage;
