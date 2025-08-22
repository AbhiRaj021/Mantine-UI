import { useNavigate } from 'react-router-dom';
import { IconSearch } from '@tabler/icons-react';
import { createSpotlight, Spotlight } from '@mantine/spotlight';

export const [searchStore, searchHandlers] = createSpotlight();

export function Search({ data }: { data: any[] }) {
  const navigate = useNavigate();

  const actions = data?.map((item) => ({
    id: item.component,
    label: item.component,
    description: item.attributes.title,
    onClick: () => navigate(`/component/${item.slug}`),
  }));

  return (
    <Spotlight
      store={searchStore}
      shortcut={['mod + K', 'mod + P', '/']}
      actions={actions || []}
      tagsToIgnore={[]}
      highlightQuery
      clearQueryOnClose
      radius="md"
      limit={7}
      nothingFound="Nothing found..."
      searchProps={{
        leftSection: <IconSearch size={20} />,
        placeholder: 'Search components...',
      }}
    />
  );
}
