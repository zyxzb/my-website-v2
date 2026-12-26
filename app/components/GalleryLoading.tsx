import { useTranslations } from 'next-intl';

const GalleryLoading = (): React.JSX.Element => {
  const t = useTranslations('Navigation');

  return <p role='status'>{t('loading')}</p>;
};

export default GalleryLoading;
