import { getTranslations } from 'next-intl/server';

import Form from '@/app/components/Form';
import FormText from '@/app/components/FormText';
import Small from '@/app/components/Small';
import GoogleRecaptchaProvider from '@/providers/GoogleRecaptchaProvider';

const ContactPage = async (): Promise<React.JSX.Element> => {
  const t = await getTranslations('ContactPage');

  return (
    <div>
      <Small>{t('title')}</Small>
      <div className='mx-auto max-w-[800px] text-center'>
        <FormText />
        <GoogleRecaptchaProvider>
          <Form />
        </GoogleRecaptchaProvider>
      </div>
    </div>
  );
};

export default ContactPage;
