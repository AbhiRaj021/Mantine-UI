import { IconArrowLeft } from '@tabler/icons-react';
import { Anchor, Box, Center, Title } from '@mantine/core';
import type { Category } from '../data';
import { Link } from 'react-router-dom';
import classes from './CategoryHeader.module.css';

interface CategoryHeaderProps {
  category: Category;
}

export function CategoryHeader({ category }: CategoryHeaderProps) {
  return (
    <>
      <Anchor component={Link} to="/#main">
        <Center inline>
          <IconArrowLeft size={14} />
          <Box component="span" ml={5}>
            Back to all categories
          </Box>
        </Center>
      </Anchor>

      <Title className={classes.title}>{category.name}</Title>
    </>
  );
}
