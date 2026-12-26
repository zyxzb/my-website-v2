import { z } from 'zod';

import { client } from '@/lib/sanity';

const projectUrl = z
  .string()
  .url()
  .refine((value: string): boolean => {
    return value.startsWith('https://') || value.startsWith('http://');
  })
  .catch('');

const coverSchema = z.object({
  url: z.string().startsWith('https://cdn.sanity.io/images/').url(),
  lqip: z.string().startsWith('data:image/').nullable().catch(null),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const projectSchema = z.object({
  _id: z.string().min(1),
  name: z.string().trim().min(1),
  githubUrl: projectUrl,
  liveUrl: projectUrl,
  tags: z.array(z.string().trim().min(1)).catch([]),
  cover: coverSchema.nullable().catch(null),
});

export type Project = z.infer<typeof projectSchema>;

const projectFields: string = `{
  _id, name, githubUrl, liveUrl, tags,
  "cover": images[0].asset->{
    url,
    "lqip": metadata.lqip,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  }
}`;

export const getProjects = async (): Promise<Project[]> => {
  const data: unknown[] = await client.fetch<unknown[]>(
    `*[_type == "project"]${projectFields}`,
    {},
    { next: { revalidate: 300 } },
  );

  const projects: Project[] = [];
  for (const item of data) {
    const result = projectSchema.safeParse(item);
    if (result.success) {
      projects.push(result.data);
    }
  }

  return projects;
};
