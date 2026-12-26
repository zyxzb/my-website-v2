import type { Project } from '@/lib/queries';

export const filterProjects = (
  projects: Project[],
  query: string,
): Project[] => {
  const term: string = query.trim().toLowerCase();
  if (!term) {
    return projects;
  }

  const matches = (value: string): boolean => {
    const text: string = value.toLowerCase();

    return (
      text.startsWith(term) ||
      text.includes(` ${term}`) ||
      text.includes(`-${term}`)
    );
  };

  return projects.filter(
    ({ name, tags }: Project): boolean => matches(name) || tags.some(matches),
  );
};
