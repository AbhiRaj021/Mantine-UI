import { useParams } from 'react-router-dom';
import { CategoryPage } from '../../CategoryPage/CategoryPage';
import { getCategoryData } from '../../data';
import { getComponentsByCategory } from '../../data/components';

export function CategoryPageRoute() {
  const { category } = useParams<{ category: string }>();
  
  if (!category) {
    return <div>Category not found</div>;
  }

  const categoryData = getCategoryData(category);
  const components = getComponentsByCategory()[category] || [];

  if (!categoryData) {
    return <div>Category not found</div>;
  }

  return (
    <CategoryPage 
      category={categoryData}
      components={components}
    />
  );
}

export default CategoryPageRoute;
