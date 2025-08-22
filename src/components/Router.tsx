import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MantineProvider } from '@mantine/core';
import { Shell } from './Shell';
import { Search } from './Search';
import HomePageRoute from './pages/index';
import CategoryPageRoute from './pages/category/[category]';
import ComponentPageRoute from './pages/component/[component]';
import ChangelogPageRoute from './pages/changelog/[changelog]';
import { getAllComponents } from './data/components';

export function Router() {
  const allComponents = getAllComponents();

  return (
    <HelmetProvider>
      <MantineProvider>
        <BrowserRouter>
          <Shell>
            <Search data={allComponents} />
            <Routes>
              <Route path="/" element={<HomePageRoute />} />
              <Route path="/category/:category" element={<CategoryPageRoute />} />
              <Route path="/component/:component" element={<ComponentPageRoute />} />
              <Route path="/changelog/:changelog" element={<ChangelogPageRoute />} />
              <Route path="*" element={<div>Page not found</div>} />
            </Routes>
          </Shell>
        </BrowserRouter>
      </MantineProvider>
    </HelmetProvider>
  );
}