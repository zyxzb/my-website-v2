import Gallery from '@/app/components/Gallery';
import { getProjects } from '@/lib/queries';

import type { Project } from '@/lib/queries';

const GalleryServer = async (): Promise<React.JSX.Element> => {
  const projects: Project[] = await getProjects();

  return <Gallery projects={projects} />;
};

export default GalleryServer;
