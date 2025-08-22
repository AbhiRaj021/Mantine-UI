import { useParams } from 'react-router-dom';
import { ChangelogPage } from '../../ChangelogPage/ChangelogPage';
import { getComponentsByChangelog } from '../../data/components';

export function ChangelogPageRoute() {
  const { changelog } = useParams<{ changelog: string }>();
  
  if (!changelog) {
    return <div>Changelog not found</div>;
  }

  const components = getComponentsByChangelog(changelog) || [];

  return (
    <ChangelogPage 
      components={components}
    />
  );
}

export default ChangelogPageRoute;
