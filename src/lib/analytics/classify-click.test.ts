import { describe, expect, it } from 'vitest';
import { profile } from '@/data/portfolio';
import { classifyClick, opensLink } from './classify-click';

const o = 'https://x.test';

describe('classifyClick', () => {
  it('recognises the résumé', () => expect(classifyClick(`${o}/Lloyd_Gene_Alcantara_Resume.pdf`, o)?.type).toBe('resume_download'));
  it('recognises a contact link', () => expect(classifyClick(`mailto:${profile.email}?subject=Hi`, o)?.type).toBe('contact_click'));
  it('recognises a project', () => expect(classifyClick('https://payrollmann.com/', o)).toEqual({ type: 'project_click', label: 'PayrollMann' }));
  it('recognises a repository', () => expect(classifyClick(`${profile.github}/CustomerHub`, o)?.label).toBe('CustomerHub'));
  it.each([profile.github, `${o}/projects`, 'mailto:someone@else.test', 'not a url'])('ignores %s', href => expect(classifyClick(href, o)).toBeNull());
});

describe('opensLink', () => {
  it('counts a left or middle click, not a right click', () => {
    expect(opensLink('click', 0)).toBe(true);
    expect(opensLink('auxclick', 1)).toBe(true);
    expect(opensLink('auxclick', 2)).toBe(false);
  });
});
