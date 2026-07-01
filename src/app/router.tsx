import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import { RootLayout } from "@/layouts/RootLayout";
import { LiveScorePage } from "@/pages/LiveScorePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

const router = createBrowserRouter([
  {
    element: (
      <RootLayout>
        <Outlet />
      </RootLayout>
    ),
    children: [
      {
        path: "/",
        element: <LiveScorePage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
