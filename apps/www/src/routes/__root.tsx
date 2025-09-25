/** biome-ignore-all lint/style/noHeadElement: <explanation> */

import type { ConvexQueryClient } from "@convex-dev/react-query";
import { ConvexProviderWithAuthKit } from "@convex-dev/workos";
import appCss from "@repo/ui/globals.css?url";
import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Scripts,
  useNavigate,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { AuthKitProvider, useAuth } from "@workos-inc/authkit-react";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";

type MyRouterContext = {
  queryClient: QueryClient;
  convexQueryClient: ConvexQueryClient;
};

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "TanStack Start Starter",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { convexQueryClient } = Route.useRouteContext();
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <AuthKitProvider
          apiHostname={import.meta.env.VITE_WORKOS_API_HOSTNAME}
          clientId={import.meta.env.VITE_WORKOS_CLIENT_ID}
          devMode
          onRedirectCallback={({ state }) => {
            if (state?.returnTo) {
              navigate({ href: state.returnTo });
            }
          }}
          redirectUri="http://localhost:3001/app"
        >
          <ConvexProviderWithAuthKit
            client={convexQueryClient.convexClient}
            useAuth={useAuth}
          >
            {children}
          </ConvexProviderWithAuthKit>
        </AuthKitProvider>
        <TanStackDevtools
          config={{
            position: "bottom-left",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
