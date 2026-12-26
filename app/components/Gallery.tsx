'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useOptimistic, startTransition } from 'react';

import Card from '@/app/components/Card';
import GalleryCards from '@/app/components/GalleryCards';
import GalleryInput from '@/app/components/GalleryInput';
import { filterProjects } from '@/lib/projectSearch';

import type { Project } from '@/lib/queries';

const Gallery = ({ projects }: { projects: Project[] }): React.JSX.Element => {
  const t = useTranslations('ProjectsPage');
  const params = useSearchParams();
  const [query, setQuery] = useOptimistic(params.get('q') ?? '');
  const results: Project[] = filterProjects(projects, query);

  const updateQuery = (value: string): void => {
    const url: URL = new URL(window.location.href);
    if (value) {
      url.searchParams.set('q', value);
    } else {
      url.searchParams.delete('q');
    }

    startTransition((): void => {
      setQuery(value);
      window.history.replaceState(null, '', url.href);
    });
  };

  return (
    <>
      <GalleryInput query={query} onChange={updateQuery} />
      {results.length ? (
        <GalleryCards>
          {results.map((project: Project) => (
            <Card
              key={project._id}
              project={project}
              onTagClick={updateQuery}
            />
          ))}
        </GalleryCards>
      ) : (
        <p role='status'>{t('empty')}</p>
      )}
    </>
  );
};

export default Gallery;
