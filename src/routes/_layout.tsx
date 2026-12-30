import { createFileRoute, Outlet } from '@tanstack/react-router';

import MainLayout from '@/layout/MainLayout';

export const Route = createFileRoute('/_layout')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}
