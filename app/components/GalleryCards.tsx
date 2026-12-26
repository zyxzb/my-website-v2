import { Children } from 'react';

import type { ReactNode } from 'react';

const GalleryCards = ({
  children,
}: {
  children: ReactNode;
}): React.JSX.Element => {
  const layout: string =
    Children.count(children) === 2
      ? 'grid grid-cols-1 items-start gap-4 md:grid-cols-2'
      : 'columns-1 gap-4 md:columns-2 [&>*]:mb-4 [&>*]:break-inside-avoid';

  return <div className={layout}>{children}</div>;
};

export default GalleryCards;
