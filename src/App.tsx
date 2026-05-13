import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { OrganismProvider } from './context/OrganismContext';
import { ToastProvider } from './components/ui/Toast';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { DetailPage } from './pages/DetailPage';
import { FormPage } from './pages/FormPage';
import { ErrorPage } from './pages/ErrorPage';

function Layout() {
  return (
    <>
      <Navbar />
      <main className="pt-14">
        <Outlet />
      </main>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'organismos', element: <GalleryPage /> },
      { path: 'organismos/nuevo', element: <FormPage /> },
      { path: 'organismos/:id', element: <DetailPage /> },
      { path: 'organismos/:id/editar', element: <FormPage /> },
    ],
  },
]);

export default function App() {
  return (
    <ToastProvider>
      <OrganismProvider>
        <RouterProvider router={router} />
      </OrganismProvider>
    </ToastProvider>
  );
}
