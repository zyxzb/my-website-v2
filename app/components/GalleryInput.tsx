import { useTranslations } from 'next-intl';
import { IoMdClose } from 'react-icons/io';

import Input from '@/app/components/Input';

import type { ChangeEvent } from 'react';

type GalleryInputProps = {
  query: string;
  onChange: (value: string) => void;
};

const GalleryInput = ({
  query,
  onChange,
}: GalleryInputProps): React.JSX.Element => {
  const t = useTranslations('ProjectsPage');

  return (
    <div className='my-8'>
      <Input
        label={t('searchInputLabel')}
        type='text'
        name='search'
        placeholder={t('searchInputPlaceholder')}
        onChange={(event: ChangeEvent<HTMLInputElement>): void =>
          onChange(event.target.value)
        }
        value={query}
      >
        <button
          type='button'
          aria-label={t('clear')}
          onClick={() => onChange('')}
          className='absolute right-1 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100'
        >
          <IoMdClose size={30} />
        </button>
      </Input>
    </div>
  );
};

export default GalleryInput;
