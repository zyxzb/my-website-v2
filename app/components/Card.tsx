import Link from 'next/link';
import { urlFor } from '@/lib/sanity';
import Image from 'next/image';
import type { Project } from '@/lib/queries';
import Tags from './Tags';

const Card = ({ project }: { project: Project }): React.JSX.Element => {
  const { name, githubUrl, liveUrl, cover, tags } = project;

  return (
    <div className='group relative inline-block max-h-max w-full overflow-hidden rounded-md border border-darkBlue transition-[border-color] duration-500 last-of-type:mb-0 dark:border-white'>
      {/* Top */}
      <div className='flex justify-between p-2 lg:p-3'>
        <div className='line-clamp-1 w-[70%]'>{name}</div>
        <div className='flex gap-2'>
          {githubUrl ? (
            <Link
              href={githubUrl}
              className='underline-offset-2 hover:underline'
              target='_blank'
              rel='noopener noreferrer'
            >
              {`</>`}
            </Link>
          ) : null}
          <Link
            href={liveUrl}
            className='underline-offset-2 hover:underline'
            target='_blank'
            rel='noopener noreferrer'
          >
            Url
          </Link>
        </div>
      </div>
      {cover?.image.asset?._ref ? (
        <Image
          src={urlFor(cover.image).url()}
          alt={name}
          className='h-auto w-full'
          width={cover.dimensions?.width ?? 500}
          height={cover.dimensions?.height ?? 300}
          sizes='(min-width: 1536px) 616px, (min-width: 768px) calc(50vw - 152px), calc(100vw - 24px)'
          placeholder={cover.lqip ? 'blur' : 'empty'}
          blurDataURL={cover.lqip || undefined}
        />
      ) : null}
      {/* Tech  */}
      <div className={`max-h-max w-full p-2 text-sm lg:p-3`}>
        <Tags tags={tags} />
      </div>
    </div>
  );
};

export default Card;
