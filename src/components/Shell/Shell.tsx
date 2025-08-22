// import { Link } from 'react-router-dom';
import { AppShell, } from '@mantine/core';
// import { Container, Group, Title } from '@mantine/core';
// import { searchHandlers } from '../Search';
import classes from './Shell.module.css';
import { HeaderMegaMenu } from '../lib';

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  return (
    <AppShell header={{ height: 60 }}>
      <AppShell.Header>
        {/* <Container size="xl" px="md" className={classes.inner}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Title size="h3" style={{ color: 'var(--mantine-color-blue-6)' }}>
              Mantine UI
            </Title>
          </Link>

          <Group visibleFrom="sm">
            <Button variant="subtle" onClick={searchHandlers.open}>
              Search Components
            </Button>
          </Group>

          <Group hiddenFrom="sm">
            <Button variant="subtle" onClick={searchHandlers.open}>
              Search
            </Button>
          </Group>
        </Container> */}
        <HeaderMegaMenu />
      </AppShell.Header>
      <AppShell.Main>
        <div className={classes.main}>{children}</div>
      </AppShell.Main>
    </AppShell>
  );
}
