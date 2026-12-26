'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { sendEmail } from '@/actions/sendEmail';
import Input from '@/app/components/Input';
import TextArea from '@/app/components/TextArea';
import { contactSchema } from '@/lib/contact';

import type { ContactData } from '@/lib/contact';
import type { SubmitHandler } from 'react-hook-form';

const Form = (): React.JSX.Element => {
  const [isPending, startTransition] = useTransition();
  const t = useTranslations('ContactPage');
  const { executeRecaptcha } = useGoogleReCaptcha();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit: SubmitHandler<ContactData> = (data: ContactData): void => {
    startTransition(async (): Promise<void> => {
      if (!executeRecaptcha) {
        toast.error(t('verificationFailed'));

        return;
      }

      try {
        const gRecaptchaToken: string = await executeRecaptcha('inquirySubmit');
        if (!gRecaptchaToken) {
          toast.error(t('verificationFailed'));

          return;
        }

        const result = await sendEmail({ ...data, gRecaptchaToken });
        if (result === 'sent') {
          toast.success(t(result));
          reset();
        } else {
          toast.error(t(result));
        }
      } catch {
        toast.error(t('sendFailed'));
      }
    });
  };

  return (
    <div className='flex flex-col gap-10'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mx-auto flex w-full max-w-[600px] flex-col gap-4'
      >
        <div className='flex flex-col gap-4 sm:flex-row'>
          <Input
            label={t('inputFirstNameLabel')}
            type='text'
            registration={register('firstName')}
            placeholder={t('inputFirstNamePlaceholder')}
            error={
              errors.firstName?.message
                ? t(errors.firstName.message)
                : undefined
            }
          />
          <Input
            label={t('inputLastNameLabel')}
            type='text'
            registration={register('lastName')}
            placeholder={t('inputLastNamePlaceholder')}
            error={
              errors.lastName?.message ? t(errors.lastName.message) : undefined
            }
          />
        </div>
        <div className='flex flex-col gap-4 sm:flex-row'>
          <Input
            label={t('inputEmailLabel')}
            type='email'
            registration={register('email')}
            placeholder={t('inputEmailPlaceholder')}
            error={errors.email?.message ? t(errors.email.message) : undefined}
          />
          <Input
            label={t('inputPhoneLabel')}
            type='tel'
            registration={register('phone')}
            placeholder={t('inputPhonePlaceholder')}
            error={errors.phone?.message ? t(errors.phone.message) : undefined}
          />
        </div>
        <TextArea
          label={t('textAreaLabel')}
          rows={6}
          placeholder={t('textAreaPlaceholder')}
          registration={register('message')}
          error={
            errors.message?.message ? t(errors.message.message) : undefined
          }
        />
        <button
          type='submit'
          disabled={isPending}
          className='bg-lightBlue p-2 text-white hover:bg-black hover:transition dark:hover:bg-white dark:hover:text-darkBlue'
        >
          {isPending ? t('loadingButton') : t('submitButton')}
        </button>
      </form>
    </div>
  );
};

export default Form;
