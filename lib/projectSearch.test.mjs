import assert from 'node:assert/strict';
import test from 'node:test';
import { filterProjects } from './projectSearch.ts';

const projects = [
  { name: 'Eko-Owoc Website', tags: ['React Hook Form'] },
  { name: 'GraceHome', tags: ['Next.js'] },
];

test('Search matches word prefixes and full tags regardless of case', () => {
  for (const query of [' owoc ', 'WEb', 'react hook form']) {
    assert.deepEqual(filterProjects(projects, query), [projects[0]]);
  }
  assert.deepEqual(filterProjects(projects, 'next.js'), [projects[1]]);
});

test('Clearing a search restores the full list and unknown terms return no results', () => {
  assert.deepEqual(filterProjects(projects, 'xyz'), []);
  assert.deepEqual(filterProjects(projects, '  '), projects);
});
