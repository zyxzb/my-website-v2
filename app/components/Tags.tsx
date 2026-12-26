type TagsProps = {
  tags: string[];
  onTagClick: (tag: string) => void;
};

const Tags = ({ tags, onTagClick }: TagsProps): React.JSX.Element => {
  return (
    <ul className='flex flex-wrap gap-2 text-center lg:gap-3'>
      {tags.map((tag: string) => (
        <li key={tag}>
          <button
            type='button'
            onClick={() => onTagClick(tag.toLowerCase())}
            className='max-h-max cursor-pointer rounded-2xl border border-darkBlue p-2 transition-[border-color] hover:border-lightBlue hover:text-lightBlue hover:transition dark:border-white dark:hover:border-lightBlue'
          >
            {tag}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Tags;
