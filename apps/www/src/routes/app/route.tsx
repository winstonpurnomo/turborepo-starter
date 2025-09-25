import {
  Sidebar,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
} from "@repo/ui/components/sidebar";
import { Skeleton } from "@repo/ui/src/components/skeleton";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useAuth } from "@workos-inc/authkit-react";

export const Route = createFileRoute("/app")({
  component: RouteComponent,
});

function RouteComponent() {
  const { isLoading, user } = useAuth();
  if (!(user || isLoading)) {
    throw redirect({ href: "/login" });
  }

  return isLoading ? (
    <div className="h-screen w-screen">
      <div className="flex h-full w-full items-center justify-center">
        <Skeleton className="h-16 w-16" />
      </div>
    </div>
  ) : (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarMenu>
          <SidebarMenuItem>Home</SidebarMenuItem>
        </SidebarMenu>
      </Sidebar>
      <SidebarRail />
      <SidebarInset>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
