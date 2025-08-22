import { Helmet } from 'react-helmet-async';
import { Container } from '@mantine/core';
import type { Category, UiComponent } from '../data';
import { CategoryHeader } from '../CategoryHeader/CategoryHeader';
import { ComponentCanvas } from '../ComponentCanvas/ComponentCanvas';
import { Shell } from '../Shell';

interface CategoryPageProps {
  category: Category;
  components: UiComponent[];
}

export function CategoryPage({ category, components }: CategoryPageProps) {
  const canvases = components.map((component, index) => (
    <ComponentCanvas {...component} key={component.slug} zIndex={components.length - index} />
  ));

  const title = `${category.name} | Mantine UI`;

  return (
    <Shell>
      <Helmet>
        <title>{title}</title>
        <meta itemProp="name" content={title} />
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
        <meta
          property="og:url"
          content={`https://ui.mantine.dev/category/${category.slug}`}
        />
      </Helmet>
      <Container size="xl" mt={50}>
        <CategoryHeader category={category} />
        {canvases}
      </Container>
    </Shell>
  );
}
