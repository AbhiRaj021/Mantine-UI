// Client-side version of components data
import type { UiComponent } from './types';

// This would normally be generated from the lib directory at build time
// For now, let's create a sample structure
const components: UiComponent[] = [
  {
    component: 'ActionToggle',
    slug: 'action-toggle',
    code: [
      {
        fileName: 'ActionToggle.tsx',
        language: 'typescript',
        code: 'export function ActionToggle() { return <div>Action Toggle</div>; }'
      }
    ],
    attributes: {
      title: 'Action Toggle',
      category: 'buttons',
      canvas: { maxWidth: 400 },
      props: {},
      changelog: 'v1.0.0'
    }
  },
  {
    component: 'HeroTitle',
    slug: 'hero-title',
    code: [
      {
        fileName: 'HeroTitle.tsx',
        language: 'typescript',
        code: 'export function HeroTitle() { return <div>Hero Title</div>; }'
      }
    ],
    attributes: {
      title: 'Hero Title',
      category: 'hero',
      canvas: { maxWidth: 800 },
      props: {},
      changelog: 'v1.0.0'
    }
  },
  {
    component: 'HeaderSimple',
    slug: 'header-simple',
    code: [
      {
        fileName: 'HeaderSimple.tsx',
        language: 'typescript',
        code: 'export function HeaderSimple() { return <div>Header Simple</div>; }'
      }
    ],
    attributes: {
      title: 'Header Simple',
      category: 'headers',
      canvas: { maxWidth: 1200 },
      props: {},
      changelog: 'v1.0.0'
    }
  }
];

export function getAllComponents(): UiComponent[] {
  return components;
}

export function getComponentsByCategory() {
  return getAllComponents().reduce<Record<string, UiComponent[]>>((acc, component) => {
    if (!(component.attributes.category in acc)) {
      acc[component.attributes.category] = [];
    }
    acc[component.attributes.category].push(component);
    return acc;
  }, {});
}

export function countComponentsByCategory() {
  return getAllComponents().reduce<Record<string, number>>((acc, component) => {
    if (!(component.attributes.category in acc)) {
      acc[component.attributes.category] = 0;
    }
    acc[component.attributes.category] += 1;
    return acc;
  }, {});
}

export function getComponentsByChangelog(changelogId: string) {
  return getAllComponents().filter((component) => component.attributes.changelog === changelogId);
}

export function getAllChangelogs() {
  return Array.from(
    new Set(getAllComponents().map((component) => component.attributes.changelog))
  ).filter((c) => c);
}