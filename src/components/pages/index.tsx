
import { HomePage } from '../HomePage/HomePage';
import { countComponentsByCategory } from '../data/components';

export function HomePageRoute() {
  const componentsCountByCategory = countComponentsByCategory();

  return (
    <HomePage 
      componentsCountByCategory={componentsCountByCategory}
    />
  );
}

export default HomePageRoute;
