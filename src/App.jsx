import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import PageTransition from '@/components/common/PageTransition';
import HomePage from '@/pages/HomePage';
import PortfolioPage from '@/pages/PortfolioPage';
import ProjectDetailsPage from '@/pages/ProjectDetailsPage';
import ServicesPage from '@/pages/ServicesPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/portfolio', element: <PortfolioPage /> },
  { path: '/portfolio/:slug', element: <ProjectDetailsPage /> },
  { path: '/services', element: <ServicesPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '*', element: <NotFoundPage /> },
];

// Jump to the top once the old page has faded out (instant, even with smooth scrolling on).
const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTop}>
        <Routes location={location} key={location.pathname}>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
          ))}
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}
