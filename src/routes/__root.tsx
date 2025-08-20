import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import Navbar from "../components/Navbar";

interface Context {
  language: string;
}

export const Route = createRootRouteWithContext<Context>()({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div className="bg-black text-white font-sans font-medium p-2">
      <Navbar />
      <Outlet />
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  );
}
