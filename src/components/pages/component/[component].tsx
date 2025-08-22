import { useParams } from 'react-router-dom';
import { ComponentPage } from '../../ComponentPage/ComponentPage';
import { getAllComponents } from '../../data/components';

export function ComponentPageRoute() {
  const { component } = useParams<{ component: string }>();
  
  if (!component) {
    return <div>Component not found</div>;
  }

  const allComponents = getAllComponents();
  const componentData = allComponents.find((c) => c.slug === component);

  if (!componentData) {
    return <div>Component not found</div>;
  }

  return (
    <ComponentPage 
      data={componentData}
    />
  );
}

export default ComponentPageRoute;
