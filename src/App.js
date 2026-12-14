import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import About from './components/About';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
/**
 *
 * Header
 *   Logo
 *   Nav Items
 * Body
 *    Search
 *    RestaurantContainer
 *      RestaurantCard
 * Footer
 *    Copyright
 *    Links
 *    Address
 *    Contact
 */

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: 'about',
        element: <About />,
      },
      {
        index: true,
        element: <Body />,
      },
    ],
  },
]);
const root = createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);
