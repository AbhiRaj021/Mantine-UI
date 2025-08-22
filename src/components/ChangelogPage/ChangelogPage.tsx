import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import { Container, Text, Title } from '@mantine/core';
import { upperFirst } from '@mantine/hooks';
import type { UiComponent } from '../data';
import { ComponentCanvas } from '../ComponentCanvas/ComponentCanvas';
import { Shell } from '../Shell';
import classes from './ChangelogPage.module.css';

interface ChangelogPageProps {
  components: UiComponent[];
}

export function ChangelogPage({ components }: ChangelogPageProps) {
  const { changelog } = useParams();
  const title = `New components: ${upperFirst(
    (changelog as string)?.replace('-', ' ') || ''
  )}`;
  const canvases = components.map((component, index) => (
    <ComponentCanvas {...component} key={component.slug} zIndex={components.length - index} />
  ));

  return (
    <Shell>
      <Helmet>
        <title>{`${title} | Mantine UI`}</title>
      </Helmet>
      <Container size="xl" mt={50}>
        <Title className={classes.title} fw={900}>
          {title}
        </Title>
        <Text size="sm" c="dimmed" mb="xl" mt="sm">
          {components.length} new components were added
        </Text>
        {canvases}
      </Container>
    </Shell>
  );
}
