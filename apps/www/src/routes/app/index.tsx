import { api } from "@repo/backend/convex/_generated/api";
import { Skeleton } from "@repo/ui/components/skeleton";
import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@workos-inc/authkit-react";
import { useQuery } from "convex/react";

export const Route = createFileRoute("/app/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { isLoading, user } = useAuth();
  const result = useQuery(api.myFunctions.myQuery2, {
    first: 1,
    second: "hello",
  });

  return (
    <>
      {isLoading ? <Skeleton /> : <div>Hello {user?.email}</div>}
      {result}
    </>
  );
}
