// Make sure the path is correct and the file exists; for example, if the file is named 'data.ts' in the parent directory:
// import { CATEGORIES } from '../data';
// Or update the path as needed to match the actual location of your data file.
import { ActionsGrid, BadgeCard, CardsCarousel, DndListHandle, FooterLinks, TableSort, UsersRolesTable } from '../lib';
import { Shell } from '../Shell';
// import { Banner } from './Banner/Banner';
// import { CategoriesList } from './CategoriesList/CategoriesList';

interface HomePageProps {
  componentsCountByCategory: Record<string, number>;
}

export function HomePage({  }: HomePageProps) {
  // const allComponentsCount = Object.keys(componentsCountByCategory).reduce(
  //   (acc, category) => acc + componentsCountByCategory[category],
  //   0
  // );

  return (
    <Shell>
      {/* <Banner componentsCount={allComponentsCount} /> */}
      <div id="main">
        {/* <CategoriesList groups={CATEGORIES} componentsCountByCategory={componentsCountByCategory} /> */}
        <CardsCarousel />
        <UsersRolesTable />
        <TableSort />
        <ActionsGrid />
        <DndListHandle />
        <BadgeCard />
        <FooterLinks/>
      </div>
    </Shell>
  );
}
