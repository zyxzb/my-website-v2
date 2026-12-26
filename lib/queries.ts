import { client } from '@/lib/sanity';

export type Project = {
  _id: string;
  name: string;
  githubUrl?: string;
  liveUrl: string;
  tags: string[];
  cover?: {
    image: { asset: { _ref: string } };
    lqip?: string | null;
    dimensions?: { width: number; height: number } | null;
  } | null;
};

export const getProjects = async (q?: string): Promise<Project[]> => {
  let query;

  if (q) {
    const sanitizedQ = q.replace(/"/g, '\\"');
    query = `
      *[_type == 'project' && (name match "${sanitizedQ}*" || tags match "${sanitizedQ}*")]`;
  } else {
    query = `*[_type == 'project']`;
  }

  return client.fetch<Project[]>(`${query}{
    ...,
    "cover": images[0] {
      "image": @,
      "lqip": asset->metadata.lqip,
      "dimensions": asset->metadata.dimensions
    }
  }`);
};
